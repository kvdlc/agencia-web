/**
 * Contenido literal de agencia.blis-corp.com (WordPress + Divi).
 *
 * Fuente: builder de la página 94017 leído por REST (`/wp-json/wp/v2/pages/94017`)
 * y DOM renderizado a 1440 px. Se conservan titulares, párrafos, botones y
 * destinos tal como están en el original; los shortcodes sin ejecutar
 * ([dsm_*]) se sustituyen por los componentes reales (carruseles, glitch,
 * typing y notación) que el plugin debía pintar.
 */

export const sitio = {
  nombre: 'Blis Agencia Creativa',
  nombreCorto: 'Blis',
  dominio: 'https://agencia.blis-corp.com',
  titulo: 'Home - Blis Agencia Creativa',
  descripcion:
    'Tu aliado estratégico en el crecimiento de tu negocio. Logos, manuales de marca, video, contenido y páginas web.',
  telefono: '+507 6798 3563',
  email: 'hola@blis-corp.com',
  paises: ['Perú', 'Ecuador', 'Panamá', 'Estados Unidos'],
  copyright: '© Blis Corp 2025',
  proyecto: 'agencia',
} as const

export const imagenes = {
  hero: '/img/agencia/hero-ilustracion-3d.webp',
  heroFlecha: '/img/agencia/hero-flecha.webp',
  nivel: '/img/agencia/nivel-ilustracion.webp',
  nube: '/img/agencia/nube.webp',
  logos: {
    atlas: '/img/agencia/marca-atlas.webp',
    dm: '/img/agencia/marca-dm.webp',
    avanti: '/img/agencia/marca-avanti.webp',
    diviseo: '/img/agencia/marca-diviseo.webp',
    vision: '/img/agencia/marca-vision.webp',
  },
  ventas: {
    movil1: '/img/agencia/app-movil-1.webp',
    movil2: '/img/agencia/app-movil-2.webp',
    movil3: '/img/agencia/app-movil-3.webp',
    grafico: '/img/agencia/grafico-crecimiento.webp',
    campana: '/img/agencia/campana.webp',
  },
  aportar: {
    centro: '/img/agencia/ilustracion-web-design.webp',
    paleta: '/img/agencia/ilustracion-paleta.webp',
    imagenes: '/img/agencia/ilustracion-imagenes.webp',
    esfera: '/img/agencia/esfera-marte.webp',
  },
  nosotros: {
    wireframe: '/img/agencia/nosotros-wireframe.webp',
    movil: '/img/agencia/nosotros-ui-movil.webp',
  },
  pasos: {
    uno: '/img/agencia/paso-1.webp',
    dos: '/img/agencia/paso-2.webp',
    tres: '/img/agencia/paso-3.webp',
    flecha: '/img/agencia/paso-flecha.webp',
    cohete: '/img/agencia/cohete.webp',
  },
  precios: {
    promo: '/img/agencia/precios-promo.webp',
    flecha: '/img/agencia/precios-flecha.webp',
    pincel: '/img/agencia/icono-pincel.webp',
    grafico: '/img/agencia/icono-grafico.webp',
    rueda: '/img/agencia/icono-rueda.webp',
    cubo: '/img/agencia/icono-cubo.webp',
    lanzamiento: '/img/agencia/icono-lanzamiento.webp',
    fondo: '/img/agencia/cta-fondo.webp',
  },
  herramientas: {
    logos: '/img/agencia/herramienta-logos.webp',
    manual: '/img/agencia/herramienta-manual.webp',
    video: '/img/agencia/herramienta-video.webp',
    contenido: '/img/agencia/herramienta-contenido.webp',
    publicidad: '/img/agencia/herramienta-publicidad.webp',
    diseno: '/img/agencia/herramienta-diseno.webp',
    miniwebs: '/img/agencia/herramienta-miniwebs.webp',
    paginas: '/img/agencia/herramienta-paginas-web.webp',
  },
  logo: '/img/agencia/logo-blis.webp',
  logoMenu: '/img/agencia/menu-logo.webp',
  logoBlanco: '/img/agencia/logo-blis-blanco.webp',
  menuIcono: '/img/agencia/menu-icono.webp',
  menuIconos: [
    '/img/agencia/menu-icono-1.webp',
    '/img/agencia/menu-icono-2.webp',
    '/img/agencia/menu-icono-3.webp',
    '/img/agencia/menu-icono-4.webp',
    '/img/agencia/menu-icono-5.webp',
  ],
  contacto: {
    equipo: '/img/agencia/habilidad-equipo.webp',
    resultados: '/img/agencia/habilidad-resultados.webp',
    experiencia: '/img/agencia/habilidad-experiencia.webp',
  },
  footer: {
    cubo: '/img/agencia/footer-cubo.webp',
    campana: '/img/agencia/footer-campana.webp',
  },
} as const

/* ------------------------------------------------------------------ */
/* Navegación                                                          */
/* ------------------------------------------------------------------ */

export const navegacion = [
  { id: 'inicio', titulo: 'Inicio', descripcion: 'Iniciemos el recorrido', icono: 0 },
  { id: 'servicios', titulo: 'Nuestros Servicios', descripcion: 'Servicios pensados específicamente para ti', icono: 1 },
  { id: 'nosotros', titulo: '¿Por qué nosotros?', descripcion: 'Es muy simple, descúbrelo por ti mismo', icono: 2 },
  { id: 'portafolio', titulo: 'Nuestro Portafolio', descripcion: 'Mira alguno de nuestros trabajos realizados', icono: 3 },
  { id: 'precios', titulo: 'Precios', descripcion: 'Precios competitivos para que no la pienses más', icono: 4 },
  { id: 'blog', titulo: 'Blog y Noticias', descripcion: 'Información relevante sobre emprendimiento', icono: 0 },
] as const

/* ------------------------------------------------------------------ */
/* 0 · Hero                                                            */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'Conecta con tus clientes.',
  titularAntes: 'TU VISIÓN, ES NUESTRA',
  titularNota: 'PASIÓN',
  parrafo: 'Tu startup necesita una web que inspire confianza. ¡Confía en Blis Corp!',
  boton: { texto: 'Iniciemos', href: '#servicios' },
} as const

/* ------------------------------------------------------------------ */
/* 1 · Servicios                                                       */
/* ------------------------------------------------------------------ */

export const servicios = {
  id: 'servicios',
  eyebrow: 'Transforma tu marca, destaca en el mercado',
  titulo: 'Expertos en estrategia creativa',
  intro: 'Crea logos únicos, videos impactantes y webs funcionales con Blis Corp',
  items: [
    {
      imagen: '/img/agencia/servicio-logo.webp',
      alt: 'Creación de logo',
      titulo: 'Creación de logo',
      texto: 'Diseñamos y entregamos logos únicos que reflejan la esencia de tu marca.',
    },
    {
      imagen: '/img/agencia/servicio-manual-marca.webp',
      alt: 'Manual de marca',
      titulo: 'Manual de marca',
      texto: 'Organizamos, estructuramos y documentamos las pautas para que tu identidad visual VENDA!',
    },
    {
      imagen: '/img/agencia/servicio-video.webp',
      alt: 'Edición de video',
      titulo: 'Edición de video',
      texto: 'Planificamos, editamos y producimos videos que transmiten tu mensaje con impacto',
    },
    {
      imagen: '/img/agencia/servicio-contenido.webp',
      alt: 'Generación de contenido',
      titulo: 'Generación de contenido',
      texto:
        'Analizamos, creamos y publicamos contenido estratégico para mantener tu marca relevante y activa.',
    },
    {
      imagen: '/img/agencia/servicio-miniweb.webp',
      alt: 'Mini webs',
      titulo: 'Mini webs',
      texto:
        'Diseñamos, desarrollamos y optimizamos webs rápidas y efectivas, ideales para emprendedores o profesionales que quieren estar en internet',
    },
    {
      imagen: '/img/agencia/servicio-pagina-web.webp',
      alt: 'Página web',
      titulo: 'Página web',
      texto:
        'Planificamos, maquetamos y entregamos páginas completas que combinan diseño y funcionalidad para conectar con tus clientes.',
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 2 · Nivel                                                           */
/* ------------------------------------------------------------------ */

export const nivel = {
  eyebrow: 'Haz que tu marca sea inolvidable',
  titulo: ['¿Listo para ir', 'al siguiente', 'nivel?'],
  boton: { texto: '¡Vamos!', href: '#nosotros' },
} as const

/* ------------------------------------------------------------------ */
/* 3 · Ventas                                                          */
/* ------------------------------------------------------------------ */

export const ventas = {
  eyebrow: 'Dale vida a tu marca.',
  titulo: 'Nos involucramos con tus ventas',
  parrafo:
    'Te brindamos soluciones que se involucran directamente con que tu negocio pueda generar más ingresos día con día.',
  boton: { texto: '¿Iniciamos?', href: '#aportar' },
} as const

/* ------------------------------------------------------------------ */
/* 4 · Logos                                                           */
/* ------------------------------------------------------------------ */

export const logos = {
  eyebrow: 'Impulsando marcas.',
  items: [
    { src: imagenes.logos.atlas, alt: 'Atlas', ancho: 150, alto: 45 },
    { src: imagenes.logos.dm, alt: 'DM', ancho: 91, alto: 35 },
    { src: imagenes.logos.avanti, alt: 'Avanti Business', ancho: 141, alto: 35 },
    { src: imagenes.logos.diviseo, alt: 'DiviSEO', ancho: 181, alto: 45 },
    { src: imagenes.logos.vision, alt: 'Vision', ancho: 119, alto: 35 },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 5 · Aportar                                                         */
/* ------------------------------------------------------------------ */

export const aportar = {
  id: 'aportar',
  eyebrow: 'Creaciones que inspiran emociones y generan conexión.',
  titulo: 'Trabajamos para aportar a tu éxito',
  tarjetas: [
    {
      imagen: imagenes.aportar.paleta,
      alt: 'Paleta de color',
      titulo: 'Paleta de color',
      texto: 'Creamos combinaciones únicas que reflejan tu identidad.',
      posicion: 'izquierda',
    },
    {
      imagen: imagenes.aportar.imagenes,
      alt: 'Imágenes de calidad',
      titulo: 'Imágenes de calidad',
      texto: 'Diseñamos imágenes que inspiran y conectan con tu audiencia.',
      posicion: 'derecha',
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 6 · Nosotros                                                        */
/* ------------------------------------------------------------------ */

export const nosotros = {
  id: 'nosotros',
  eyebrow: 'Sobre nosotros',
  titulo: 'Hacemos que tu negocio genere ingresos en línea',
  parrafo: 'Creamos soluciones digitales diseñadas para aumentar tus ventas y maximizar tus ganancias.',
  boton: { texto: 'Quiero Vender', href: '#precios' },
} as const

/* ------------------------------------------------------------------ */
/* 7 · Pasos                                                           */
/* ------------------------------------------------------------------ */

export const pasos = {
  eyebrow: 'Destaca entre la multitud',
  typing: {
    antes: 'Haz que tu marca sea la ',
    palabras: ['PRIMERA', 'MEJOR', 'ÚNICA'],
    despues: ' opción para tus clientes',
  },
  items: [
    {
      numero: '1.',
      titulo: '1. Cuéntanos tu idea',
      icono: imagenes.pasos.uno,
      texto:
        'Comparte los detalles de tu negocio y tus objetivos. y convertiremos tus ideas en una estrategia ganadora.',
    },
    {
      numero: '2.',
      titulo: '2. Diseñamos y creamos',
      icono: imagenes.pasos.dos,
      texto:
        'Desarrollamos el logo, contenido y página web que se ajuste a las necesidades de tu mercado.',
    },
    {
      numero: '3.',
      titulo: '3. Lanza y crece',
      icono: imagenes.pasos.tres,
      texto:
        'Con todo listo, empieza a atraer clientes, generar ingresos y posicionar tu marca en el mercado.',
    },
  ],
  boton: { texto: '¡INICIEMOS AHORA!', href: '#portafolio' },
} as const

/* ------------------------------------------------------------------ */
/* 8 · Portafolio                                                      */
/* ------------------------------------------------------------------ */

export const portafolio = {
  id: 'portafolio',
  titulo: 'Logotipos',
  marcas: [
    {
      nombre: 'Paz Soldán FC',
      portada: '/img/agencia/marca-paz-soldan-portada.webp',
      manual: '/img/agencia/marca-paz-soldan-manual.webp',
      descripcion:
        'Una academia de futbol zonal con mucha historia,donde quisimos darle un aire completamente nuevo haciendo que sea mucho más vistosa y apetecible.',
      carpeta: 'paz-soldan',
      total: 31,
    },
    {
      nombre: 'PetVerso',
      portada: '/img/agencia/marca-petverso-portada.webp',
      manual: '/img/agencia/marca-petverso-manual.webp',
      descripcion:
        'Esta es una tienda que vende accesorios para mascotas, no quisimos poner el típico gato o perro así que fuimos un poco más atrevidos integrando un travieso calamar.',
      carpeta: 'petverso',
      total: 20,
    },
    {
      nombre: 'Prisma Motors',
      portada: '/img/agencia/marca-prisma-portada.webp',
      manual: '/img/agencia/marca-prisma-manual.webp',
      descripcion:
        'Prisma Motors nos confió la actualización de su logotipo e identidad corporativa para su relanzamiento, quedarón muy satisfechos con el resultado',
      carpeta: 'prisma-motors',
      total: 25,
    },
    {
      nombre: 'Cultivo Vivo',
      portada: '/img/agencia/marca-cultivo-portada.webp',
      manual: '/img/agencia/marca-cultivo-manual.webp',
      descripcion:
        'Cultivo vivo vende alimentos orgánicos, la idea es poder llevar los alimentos la casa del consumidor directamente a través de una app que está en desarrollo',
      carpeta: 'cultivo-vivo',
      total: 9,
    },
  ],
} as const

/** Rutas de las 85 piezas reales de los carruseles de portafolio. */
export const galeriasPortafolio = portafolio.marcas.map((marca) => ({
  nombre: marca.nombre,
  carpeta: marca.carpeta,
  imagenes: Array.from(
    { length: marca.total },
    (_, i) => `/img/agencia/portafolio-${marca.carpeta}-${String(i + 1).padStart(2, '0')}.webp`,
  ),
}))

/* ------------------------------------------------------------------ */
/* 9 · Testimonios                                                     */
/* ------------------------------------------------------------------ */

export const testimonios = {
  eyebrow: 'Testimonios',
  titulo: 'Lo que dicen nuestros clientes',
  items: [
    {
      texto:
        '«Necesitaba un logo que reflejara la esencia de mi tienda de artesanías. Blis Corp escuchó mis ideas y las transformó en un diseño profesional y atractivo. Desde que lo implementé, los clientes me reconocen más fácilmente. Fue el inicio de mi crecimiento.»',
      nombre: 'Irene de la Cruz',
      empresa: 'Joyería Finexas',
      foto: '/img/agencia/testimonio-irene.webp',
      tono: 'morado',
    },
    {
      texto:
        '«Siempre tuve problemas para mantener una imagen coherente en mi negocio. Blis Corp creó un manual de marca que organizó todo: colores, tipografías y estilo visual. Ahora, mi presencia es más profesional, y he notado cómo los clientes confían más en mi marca.»',
      nombre: 'José García',
      empresa: 'Prisma Motors',
      foto: '/img/agencia/testimonio-jose.webp',
      tono: 'morado',
    },
    {
      texto:
        '«Quería lanzar mi curso online, pero no sabía cómo crear un video promocional atractivo. Blis Corp editó el material con profesionalismo, logrando captar la atención de mis primeros estudiantes. ¡Fue clave para el lanzamiento!»',
      nombre: 'Juan Carlos Rodriguez',
      empresa: 'Xpand Capital',
      foto: '/img/agencia/testimonio-juan.webp',
      tono: 'morado',
    },
    {
      texto:
        '«Soy emprendedora y necesitaba una página sencilla para mostrar mis productos. Blis Corp creó una mini web rápida y funcional, y gracias a eso mis clientes pueden contactarme directamente. Mis ventas mejoraron de inmediato.»',
      nombre: 'Valeria Jiménez',
      empresa: 'Venus Centro Estético',
      foto: '/img/agencia/testimonio-valeria.webp',
      tono: 'morado',
    },
    {
      texto:
        '«Mi cuenta de redes sociales estaba inactiva y apenas tenía interacción. Blis Corp comenzó a generar contenido estratégico para mi negocio, y en tres meses, mis ventas aumentaron un 25%. Ahora mis clientes siempre están al tanto de mis productos.»',
      nombre: 'Gabriela Ortiz',
      empresa: 'Galu Inmobiliaria',
      foto: '/img/agencia/testimonio-gabriela.webp',
      tono: 'verde',
    },
    {
      texto:
        '«Mi negocio necesitaba crecer, pero no tenía presencia online. Blis Corp diseñó una página web completa con todo lo que necesitaba. Ahora recibo pedidos directamente desde el sitio y he duplicado mis ingresos en seis meses.»',
      nombre: 'Alejandro Vargas',
      empresa: 'Founder of DiviSeo',
      foto: '/img/agencia/testimonio-alejandro.webp',
      tono: 'verde',
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 10 · Precios                                                        */
/* ------------------------------------------------------------------ */

export interface Paquete {
  nombre: string
  subtitulo: string
  precio: string
  periodo: string
  href: string
  destacado?: boolean
  incluye: { titulo: string; texto?: string }[]
}

export const precios = {
  id: 'precios',
  eyebrow: 'Invierte en tu negocio, obtén resultados.',
  titulo: 'Soluciones accesibles para impulsar tu marca.',
  intro: 'Elige el paquete que se ajuste a tus necesidades y empieza a generar ingresos hoy.',
  pista: '¿Con qué iniciamos?',
  glitch: '🚀 ¡Transforma tu negocio 🤑 Hoy!',
  tabs: [
    {
      id: 'monthly',
      etiqueta: 'Branding',
      tarjeta: {
        titulo: 'Invierte en el crecimiento de tu marca.',
        boton: 'Cotización a medida',
        href: 'https://bliscorp.link/agencia-publicidad-personalizada-280694',
        imagen: imagenes.precios.promo,
      },
      paquetes: [
        {
          nombre: 'Creación de logotipo',
          subtitulo: 'Lo mejor para iniciar',
          precio: '80',
          periodo: 'entrega 3 días',
          href: 'https://bliscorp.link/agencia-logo-280696',
          incluye: [
            { titulo: '3 Propuestas de logo.' },
            { titulo: 'Paleta de colores.' },
            { titulo: 'Tipografía' },
            { titulo: 'Imagen en 3D' },
            { titulo: '1 Post para Redes.' },
          ],
        },
        {
          nombre: 'Manual de marca',
          subtitulo: 'Consolida tu imagen',
          precio: '200',
          periodo: 'entrega 7 días',
          href: 'https://bliscorp.link/agencia-manual-de-marca-280697',
          destacado: true,
          incluye: [
            { titulo: 'Todo del Paquete: "Creación de logotipo"' },
            { titulo: '10 Flyers para Redes: Post e Historia' },
            { titulo: 'Diseño de hoja membretada' },
            { titulo: 'Diseño de tarjetas de presentación' },
            { titulo: 'Creación de portada de Facebook' },
            { titulo: 'Diseño de 1 fondo para zoom' },
            { titulo: 'Diseño de firma de E-mail' },
            { titulo: 'Foto de perfil para Redes' },
          ],
        },
        {
          nombre: 'Contenido Mensual',
          subtitulo: 'Gerencia Comercial',
          precio: '250',
          periodo: 'mensual',
          href: 'https://bliscorp.link/agencia-contenido-mensual-280698',
          incluye: [
            { titulo: '12 Post (Imágenes personalizadas)' },
            { titulo: '10 Historias (Acondicionado del post)' },
            { titulo: '2 Tiktoks / Reels (Grabados o animados)' },
            { titulo: '1 Banner Personalizado (Facebook, whatsapp)' },
            { titulo: 'Generación de textos persuasivos' },
          ],
        },
      ] as Paquete[],
    },
    {
      id: 'yearly',
      etiqueta: 'Página web',
      tarjeta: {
        titulo: 'No dejes que tu competencia se adelante.',
        boton: 'Cotización a medida',
        href: 'https://bliscorp.link/agencia-web-personalizada-280695',
        imagen: imagenes.precios.lanzamiento,
      },
      paquetes: [
        {
          nombre: 'Mini web',
          subtitulo: 'Bien para empezar',
          precio: '100',
          periodo: 'entrega 3 días',
          href: 'https://bliscorp.link/agencia-miniweb-280699',
          incluye: [
            { titulo: 'Diseño Personalizado:', texto: 'Creación de un diseño único y exclusivo para tu mini web, alineado a la identidad visual de tu empresa.' },
            { titulo: 'Enlaces a Redes y Contacto:', texto: 'Integración de enlaces a redes sociales, WhatsApp, correo, página web, y otras plataformas relevantes.' },
            { titulo: 'Personalización de Colores', texto: 'Adaptación de los colores y la tipografía a la imagen corporativa de tu negocio para una experiencia coherente.' },
            { titulo: 'Sección de Servicios o Productos:', texto: 'Breve descripción de tus servicios o productos más importantes.' },
            { titulo: 'Adecuado para Móviles:', texto: 'Optimización para dispositivos móviles y fácil visualización desde cualquier navegador.' },
            { titulo: 'Único pago', texto: 'Incluye Link Genérico y Hosting' },
          ],
        },
        {
          nombre: 'Página Web',
          subtitulo: 'Para consolidados',
          precio: '300',
          periodo: 'entrega 7 días',
          href: 'https://bliscorp.link/agencia-paginaweb-280700',
          destacado: true,
          incluye: [
            { titulo: 'Todo lo que necesitas', texto: 'Página web de presentación con la información esencial de la empresa.' },
            { titulo: 'Adaptabilidad móvil', texto: 'Diseño responsivo adaptable a móviles y tablets.' },
            { titulo: 'No pierdas prospectos', texto: 'Sección de contacto con formulario y datos de contacto.' },
            { titulo: 'Posicionate como autoridad', texto: 'Blog para publicaciones de contenido.' },
            { titulo: 'Simplemente hermosa', texto: 'Creación de estructura visual y diseño de interfaz (UI/UX).' },
            { titulo: 'No te preocupes de nada', texto: 'Configuración de dominio (.com) y hosting (almacenamiento web) por 1 año' },
            { titulo: 'Primero tú, luego la competencia', texto: 'Optimización SEO básica para mejorar la visibilidad en motores de búsqueda.' },
            { titulo: 'Revisa la actividad en tu Smartphone', texto: 'Integración de Google Analytics para monitoreo de visitas y rendimiento.' },
            { titulo: 'Adminístralo tú mismo', texto: 'Capacitación básica para autogestión del contenido de la página.' },
            { titulo: '🎁 Obsequio', texto: 'Un mes de soporte técnico post-entrega.' },
          ],
        },
        {
          nombre: 'Tienda en línea',
          subtitulo: 'Sólo si quieres facturar',
          precio: '400',
          periodo: 'entrega 10 días',
          href: 'https://bliscorp.link/agencia-tiendaonline-280701',
          incluye: [
            { titulo: 'Todo de: "Página web" más...' },
            { titulo: 'Pasarela de pago segura', texto: 'Incrustamos opciones de pago flexibles para acelerar la venta.' },
            { titulo: 'Control de ventas', texto: 'Desde el celular para gestionar los ingresos y el inventario en tiempo real.' },
            { titulo: 'Cargamos tu inventario', texto: 'Hasta 20 productos (costo adicional de $2 por cada producto extra).' },
          ],
        },
      ] as Paquete[],
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 11 · CTA ventas                                                     */
/* ------------------------------------------------------------------ */

export const ctaVentas = {
  eyebrow: 'Sabemos que no se trata sólo de diseñitos',
  titulo: 'Empecemos a generar ventas!',
  parrafo:
    'Creamos estrategias que te permitan tener mayor volumen de clientes y obviamente de ventas, deja de perder dinero y empecemos ya!',
  boton: { texto: 'Iniciemos', href: '#contacto' },
} as const

/* ------------------------------------------------------------------ */
/* 12 · Herramientas                                                   */
/* ------------------------------------------------------------------ */

export const herramientas = {
  eyebrow: 'Equipa tu negocio para el éxito.',
  titulo: 'Herramientas poderosas',
  intro:
    'Todo lo que necesitas para llevar tu marca al siguiente nivel. Desde diseño hasta contenido, ofrecemos soluciones integrales para potenciar tu crecimiento',
  items: [
    { titulo: 'Creación de Logos', texto: 'Diseños únicos que definen la identidad de tu marca.', icono: imagenes.herramientas.logos },
    { titulo: 'Manual de Marca', texto: 'Coherencia y profesionalismo para destacar en el mercado.', icono: imagenes.herramientas.manual },
    { titulo: 'Edición de Video', texto: 'Contenido visual impactante que conecta con tu audiencia.', icono: imagenes.herramientas.video },
    { titulo: 'Generación de Contenido', texto: 'Publicaciones atractivas que generan interacción.', icono: imagenes.herramientas.contenido },
    { titulo: 'Publicidad Digital', texto: 'Estrategias que atraen y retienen a tu público objetivo.', icono: imagenes.herramientas.publicidad },
    { titulo: 'Diseño Gráfico', texto: 'Creatividad visual que potencia el mensaje de tu marca.', icono: imagenes.herramientas.diseno },
    { titulo: 'Mini Webs', texto: 'Soluciones rápidas y efectivas para tu presencia online.', icono: imagenes.herramientas.miniwebs },
    { titulo: 'Páginas Web', texto: 'Sitios optimizados que convierten visitas en clientes.', icono: imagenes.herramientas.paginas },
  ],
} as const

/* ------------------------------------------------------------------ */
/* 13 · Blog                                                           */
/* ------------------------------------------------------------------ */

export const blog = {
  id: 'blog',
  eyebrow: 'Desde el blog',
  titulo: 'Nuestros artículos más recientes',
  leerMas: 'Leer más',
} as const

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const conversemos = {
  titulo: 'Conversemos',
  intro: 'Creamos soluciones personalizadas para que tu negocio destaque y genere ingresos.',
  beneficios: [
    {
      titulo: 'Equipo de los mejores expertos digitales',
      texto: 'Creamos estrategias que transforman negocios en éxitos.',
      icono: imagenes.contacto.equipo,
    },
    {
      titulo: 'Nos enfocamos en los mejores resultados',
      texto: 'Soluciones personalizadas para maximizar tus ingresos.',
      icono: imagenes.contacto.resultados,
    },
    {
      titulo: '10 años de experiencia',
      texto: 'Innovación y profesionalismo respaldan cada proyecto.',
      icono: imagenes.contacto.experiencia,
    },
  ],
  formTitulo: 'Juntos lograremos que tu visión se convierta en resultados reales.',
  enviar: 'Enviar',
  campos: {
    nombre: 'Tu nombre:',
    email: 'Correo electrónico:',
    celular: 'Celular:',
    asunto: 'Asunto:',
    mensaje: 'Tu mensaje: (opcional)',
  },
  agradecimiento: '¡Gracias! Te contactamos en breve.',
  pie: 'En Blis Agencia Creativa nos dedicamos a ofrecer soluciones innovadoras y personalizadas para ayudarte a alcanzar tus metas. Nuestro compromiso es garantizar calidad, confianza y resultados en todo lo que hacemos. ¡Gracias por acompañarnos en este viaje!',
  legal: [
    { texto: 'Política de privacidad', href: '#' },
    { texto: 'Términos y condiciones', href: '#' },
  ],
} as const

/** Columnas de artículos del pie (los mismos posts del WordPress original). */
export const blogPie = [
  { titulo: 'Web design', items: ['blog-seo-velocidad', 'blog-guia-seo', 'blog-plataforma-web', 'blog-ecommerce'] },
  { titulo: 'Marketing', items: ['blog-destacar-marca', 'blog-seo-velocidad', 'blog-videos-atractivos', 'blog-paleta-colores'] },
  { titulo: 'Branding', items: ['blog-destacar-marca', 'blog-paleta-colores', 'blog-estrategias-branding', 'blog-fidelizacion'] },
] as const
