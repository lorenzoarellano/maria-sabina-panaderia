import type { APIRoute } from 'astro';
import { site, direccionCompleta } from '../config/site.ts';
import { catalogo, lineas } from '../data/catalogo.ts';
import { historia, preguntas, proceso } from '../data/contenido.ts';

export const prerender = false;

/** Resumen en Markdown para modelos de lenguaje (estándar llms.txt) · LLMO / GEO. */
export const GET: APIRoute = () => {
  const linea = (l: 'salado' | 'dulce') =>
    [`### ${lineas[l].titulo}`, lineas[l].descripcion, '', ...catalogo.filter((p) => p.linea === l).map((p) => `- **${p.nombre}**: ${p.resumen} Uso: ${p.uso}${p.temporada ? ` (temporada: ${p.temporada})` : ''}`)].join('\n');

  const md = `# ${site.nombre}

> Panadería artesanal B2B en Durango, México. Hornea con leña pan salado de diario y especialidades dulces para restaurantes, cafeterías, hoteles y distribuidores. No tiene venta de mostrador; los pedidos se hacen por WhatsApp Business.

## Datos clave
- Nombre: ${site.nombre}
- Tipo: panadería artesanal B2B (dark bakery, sin mostrador)
- Ubicación: ${direccionCompleta}
- Zona de servicio: Victoria de Durango y estado de Durango
- WhatsApp Business: ${site.telefonoVisible} (https://wa.me/${site.whatsapp})
- Correo: ${site.correo}
- Corte de pedidos: ${site.operacion.corte} hora de Durango, inclusive, para el horneado del día siguiente
- Horneado: ${site.operacion.horno} AM diario (no es hora de reparto)
- Precios: por acuerdo con cada negocio; no hay precios públicos
- Sitio: ${site.url}

## Cómo pedir
${proceso.map((p, i) => `${i + 1}. **${p.titulo}** (${p.hora}): ${p.texto} ${p.detalle}`).join('\n')}

## Catálogo
${linea('salado')}

${linea('dulce')}

## Historia
${historia.parrafos.join('\n\n')}

## Preguntas frecuentes
${preguntas.map((q) => `### ${q.pregunta}\n${q.respuesta}`).join('\n\n')}

## Páginas
- [Inicio](${site.url}/): catálogo, proceso, historia, preguntas y contacto
- [Aviso de privacidad](${site.url}/aviso-de-privacidad)
- [Aviso de cookies](${site.url}/politica-de-cookies)
- [Términos y condiciones](${site.url}/terminos-y-condiciones)
`;
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
};
