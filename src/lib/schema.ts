import { site, direccionCompleta } from '../config/site.ts';
import { catalogo, lineas } from '../data/catalogo.ts';
import { preguntas, proceso } from '../data/contenido.ts';

/**
 * Grafo JSON-LD para buscadores y motores de respuesta (SEO / AEO / LLMO / GEO).
 * `Bakery` especializa `LocalBusiness`. Sin precios ni ofertas (acuerdos por cliente).
 */
const ID = {
  negocio: `${site.url}/#panaderia`,
  web: `${site.url}/#sitio`,
  pagina: `${site.url}/#portada`,
  faq: `${site.url}/#preguntas`,
  catalogo: `${site.url}/#catalogo`,
  proceso: `${site.url}/#proceso`,
};

const direccion = {
  '@type': 'PostalAddress',
  streetAddress: site.direccion.calle,
  addressLocality: site.direccion.ciudad,
  addressRegion: site.direccion.estado,
  postalCode: site.direccion.codigoPostal,
  addressCountry: site.direccion.pais,
};

export const negocio = {
  '@type': ['Bakery', 'LocalBusiness'],
  '@id': ID.negocio,
  name: site.nombre,
  alternateName: ['María Sabina', 'Panadería María Sabina', 'Maria Sabina Panaderia'],
  slogan: 'Pan de oficio',
  description: site.descripcion,
  url: site.url,
  logo: `${site.url}/img/logo-principal-480.webp`,
  image: [`${site.url}/img/hero-dentro-1344.webp`, `${site.url}/img/carbon-humo-1344.webp`, `${site.url}/img/manos-masa-1344.webp`, `${site.url}/img/mesa-amanecer-1344.webp`],
  telephone: `+${site.whatsapp}`,
  email: site.correo,
  address: direccion,
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lon },
  hasMap: `https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lon}#map=16/${site.geo.lat}/${site.geo.lon}`,
  areaServed: [
    { '@type': 'City', name: 'Victoria de Durango', containedInPlace: { '@type': 'State', name: 'Durango' } },
    { '@type': 'State', name: 'Durango, México' },
  ],
  knowsAbout: [
    'Pan artesanal', 'Masa madre', 'Horno de leña', 'Pan dulce mexicano',
    'Abasto de pan para restaurantes', 'Panadería B2B', 'Distribución de pan en Durango',
  ],
  audience: { '@type': 'BusinessAudience', audienceType: 'Restaurantes, cafeterías, hoteles y distribuidores' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Ventas B2B',
    telephone: `+${site.whatsapp}`,
    email: site.correo,
    areaServed: 'MX-DUR',
    availableLanguage: 'es',
    url: `https://wa.me/${site.whatsapp}`,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    '@id': ID.catalogo,
    name: 'Catálogo de pan artesanal para negocios',
    itemListElement: (['salado', 'dulce'] as const).map((l) => ({
      '@type': 'OfferCatalog',
      name: lineas[l].titulo,
      description: lineas[l].descripcion,
      itemListElement: catalogo
        .filter((p) => p.linea === l)
        .map((p) => ({
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
          itemOffered: {
            '@type': 'Product',
            name: p.nombre,
            description: `${p.resumen} ${p.uso}`,
            ...(p.foto && { image: `${site.url}/img/catalogo/${p.slug}-1152.webp` }),
            category: lineas[l].titulo,
            brand: { '@id': ID.negocio },
          },
        })),
    })),
  },
  publicAccess: false,
  isAccessibleForFree: false,
};

export function grafoPortada(): string {
  const grafo = {
    '@context': 'https://schema.org',
    '@graph': [
      negocio,
      {
        '@type': 'WebSite',
        '@id': ID.web,
        url: site.url,
        name: site.nombre,
        inLanguage: site.idioma,
        publisher: { '@id': ID.negocio },
      },
      {
        '@type': 'WebPage',
        '@id': ID.pagina,
        url: site.url,
        name: 'Panadería artesanal B2B en Durango | María Sabina Panadería',
        isPartOf: { '@id': ID.web },
        about: { '@id': ID.negocio },
        inLanguage: site.idioma,
        primaryImageOfPage: `${site.url}/img/hero-dentro-1344.webp`,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-titulo', '.hero__bajada', '#preguntas details'] },
      },
      {
        '@type': 'HowTo',
        '@id': ID.proceso,
        name: 'Cómo pedir pan artesanal para tu negocio en Durango',
        description: `Confirma antes de las ${site.operacion.corte} para el horneado de las ${site.operacion.horno} AM del día siguiente.`,
        step: proceso.map((p, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: p.titulo,
          text: `${p.texto} ${p.detalle}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': ID.faq,
        about: { '@id': ID.negocio },
        mainEntity: preguntas.map((q) => ({
          '@type': 'Question',
          name: q.pregunta,
          acceptedAnswer: { '@type': 'Answer', text: q.respuesta },
        })),
      },
    ],
  };
  return JSON.stringify(grafo).replace(/</g, '\\u003c');
}

export function grafoLegal(titulo: string, ruta: string): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: titulo,
        url: `${site.url}${ruta}`,
        inLanguage: site.idioma,
        isPartOf: { '@id': ID.web },
        publisher: { '@id': ID.negocio },
        dateModified: site.legal.actualizado,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
          { '@type': 'ListItem', position: 2, name: titulo, item: `${site.url}${ruta}` },
        ],
      },
    ],
  }).replace(/</g, '\\u003c');
}

export { direccionCompleta };
