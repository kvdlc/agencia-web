/**
 * Artículos reales del blog de agencia.blis-corp.com.
 *
 * Tomados de `/wp-json/wp/v2/posts` (título, enlace y categorías literales).
 * Las miniaturas se descargaron del WordPress original a
 * `public/img/agencia/blog-*.webp`.
 */

export interface Post {
  slug: string
  titulo: string
  href: string
  categorias: string[]
  imagen: string
}

const base = 'https://agencia.blis-corp.com'

export const posts: Record<string, Post> = {
  'blog-destacar-marca': {
    slug: 'blog-destacar-marca',
    titulo: '🌟 Cómo Destacar Tu Marca en un Mercado Saturado: Estrategias Efectivas para el Éxito 🌟',
    href: `${base}/%f0%9f%8c%9f-como-destacar-tu-marca-en-un-mercado-saturado-estrategias-efectivas-para-el-exito-%f0%9f%8c%9f/`,
    categorias: ['Branding', 'Publicidad'],
    imagen: '/img/agencia/blog-destacar-marca.webp',
  },
  'blog-seo-velocidad': {
    slug: 'blog-seo-velocidad',
    titulo:
      '🚀 Mejora tu SEO: Cómo la Velocidad de Carga Web Impacta tu Posicionamiento en Google 🌐',
    href: `${base}/%f0%9f%9a%80-mejora-tu-seo-como-la-velocidad-de-carga-web-impacta-tu-posicionamiento-en-google-%f0%9f%8c%90/`,
    categorias: ['Pagina Web', 'SEO'],
    imagen: '/img/agencia/blog-seo-velocidad.webp',
  },
  'blog-videos-atractivos': {
    slug: 'blog-videos-atractivos',
    titulo: '🎥 Cómo Crear Videos Atractivos que Captan la Atención de tu Audiencia 📈',
    href: `${base}/%f0%9f%8e%a5-como-crear-videos-atractivos-que-captan-la-atencion-de-tu-audiencia-%f0%9f%93%88/`,
    categorias: ['Publicidad', 'Videos'],
    imagen: '/img/agencia/blog-videos-atractivos.webp',
  },
  'blog-paleta-colores': {
    slug: 'blog-paleta-colores',
    titulo:
      '🌈 Cómo Elegir la Paleta de Colores Perfecta para tu Marca y Aumentar tu Reconocimiento 🌟',
    href: `${base}/%f0%9f%8c%88-como-elegir-la-paleta-de-colores-perfecta-para-tu-marca-y-aumentar-tu-reconocimiento-%f0%9f%8c%9f/`,
    categorias: ['Branding', 'Publicidad'],
    imagen: '/img/agencia/blog-paleta-colores.webp',
  },
  'blog-guia-seo': {
    slug: 'blog-guia-seo',
    titulo:
      '🌟 Guía Completa de SEO: Estrategias Efectivas para Mejorar tu Posicionamiento en Google 🚀',
    href: `${base}/%f0%9f%8c%9f-guia-completa-de-seo-estrategias-efectivas-para-mejorar-tu-posicionamiento-en-google-%f0%9f%9a%80/`,
    categorias: ['Pagina Web', 'SEO'],
    imagen: '/img/agencia/blog-guia-seo.webp',
  },
  'blog-plataforma-web': {
    slug: 'blog-plataforma-web',
    titulo: '🛠️ Cómo elegir la mejor plataforma para tu página web: WordPress, Wix o Shopify',
    href: `${base}/%f0%9f%9b%a0%ef%b8%8f-como-elegir-la-mejor-plataforma-para-tu-pagina-web-wordpress-wix-o-shopify/`,
    categorias: ['Pagina Web'],
    imagen: '/img/agencia/blog-plataforma-web.webp',
  },
  'blog-ecommerce': {
    slug: 'blog-ecommerce',
    titulo: '💵 E-commerce: Pasos clave para lanzar una tienda online exitosa',
    href: `${base}/%f0%9f%92%b5-e-commerce-pasos-clave-para-lanzar-una-tienda-online-exitosa/`,
    categorias: ['Pagina Web'],
    imagen: '/img/agencia/blog-ecommerce.webp',
  },
  'blog-estrategias-branding': {
    slug: 'blog-estrategias-branding',
    titulo:
      '🌟 «Estrategias de Branding Efectivas: Claves para el Éxito Empresarial en Cualquier Tiempo» 🌟',
    href: `${base}/%f0%9f%8c%9f-estrategias-de-branding-efectivas-claves-para-el-exito-empresarial-en-cualquier-tiempo-%f0%9f%8c%9f/`,
    categorias: ['Branding', 'Publicidad'],
    imagen: '/img/agencia/blog-estrategias-branding.webp',
  },
  'blog-fidelizacion': {
    slug: 'blog-fidelizacion',
    titulo:
      '🌟 Estrategias Efectivas para Fortalecer la Relación entre Marca y Fidelización de Clientes 🌟',
    href: `${base}/%f0%9f%8c%9f-estrategias-efectivas-para-fortalecer-la-relacion-entre-marca-y-fidelizacion-de-clientes-%f0%9f%8c%9f/`,
    categorias: ['Branding', 'Publicidad'],
    imagen: '/img/agencia/blog-fidelizacion.webp',
  },
}

/** Orden exacto de los 4 artículos del lateral de la sección Blog. */
export const postsLateral = [
  posts['blog-destacar-marca'],
  posts['blog-seo-velocidad'],
  posts['blog-videos-atractivos'],
  posts['blog-paleta-colores'],
] as Post[]

/** Artículos del carrusel de blog (los más recientes del sitio). */
export const postsCarrusel = [
  posts['blog-destacar-marca'],
  posts['blog-seo-velocidad'],
  posts['blog-videos-atractivos'],
  posts['blog-paleta-colores'],
  posts['blog-guia-seo'],
  posts['blog-estrategias-branding'],
] as Post[]
