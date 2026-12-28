import type { APIRoute } from 'astro';
import { site } from '../config/site.ts';
import { lineas, porLinea, type Linea } from '../data/catalogo.ts';

export const prerender = false;

const imagenesPortada = [
  '/img/hero-dentro-1344.webp', '/img/carbon-humo-1344.webp', '/img/mesa-amanecer-1344.webp', '/img/manos-masa-1344.webp',
  ...(Object.keys(lineas) as Linea[]).flatMap(porLinea).filter((p) => p.foto).map((p) => `/img/catalogo/${p.slug}-1152.webp`),
];

const paginas: { ruta: string; prioridad: string; frecuencia: string; imagenes?: string[] }[] = [
  { ruta: '/', prioridad: '1.0', frecuencia: 'weekly', imagenes: imagenesPortada },
  { ruta: '/aviso-de-privacidad', prioridad: '0.3', frecuencia: 'yearly' },
  { ruta: '/politica-de-cookies', prioridad: '0.3', frecuencia: 'yearly' },
  { ruta: '/terminos-y-condiciones', prioridad: '0.3', frecuencia: 'yearly' },
];

export const GET: APIRoute = () => {
  const urls = paginas
    .map((p) => {
      const imagen = (p.imagenes ?? []).map((i) => `<image:image><image:loc>${site.url}${i}</image:loc></image:image>`).join('');
      return `<url><loc>${site.url}${p.ruta === '/' ? '' : p.ruta}</loc><lastmod>${site.legal.actualizado}</lastmod><changefreq>${p.frecuencia}</changefreq><priority>${p.prioridad}</priority>${imagen}</url>`;
    })
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } },
  );
};
