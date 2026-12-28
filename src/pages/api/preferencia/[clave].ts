import type { APIRoute } from 'astro';
import { esClave, preferencias } from '../../../lib/preferencias.ts';

export const prerender = false;

// GIF transparente de 1×1: el CSS lo «pinta» como fondo invisible de un elemento de 1 px.
const PIXEL = Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'), (c) => c.charCodeAt(0));
const UN_ANIO = 60 * 60 * 24 * 365;

export const GET: APIRoute = ({ params, cookies, url, redirect }) => {
  const clave = params['clave'];
  if (!esClave(clave)) return new Response('Preferencia no válida', { status: 404 });

  const { cookie, valor } = preferencias[clave];
  cookies.set(cookie, valor, {
    path: '/',
    maxAge: UN_ANIO,
    sameSite: 'lax',
    httpOnly: true,
    secure: url.protocol === 'https:',
  });

  // Respaldo accesible: si llega como enlace normal, regresa a la página de origen.
  const volver = url.searchParams.get('volver');
  if (volver && volver.startsWith('/') && !volver.startsWith('//')) return redirect(volver, 303);

  return new Response(PIXEL, {
    headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store, max-age=0', 'X-Robots-Tag': 'noindex' },
  });
};
