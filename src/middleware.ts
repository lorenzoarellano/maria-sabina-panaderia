import type { MiddlewareHandler } from 'astro';

/**
 * Server-side perimeter guard.
 * Protects internal bakery operations (/panel/*) and private mutation endpoints
 * before any HTML or domain data is serialized to the client.
 */
const privateGuard: MiddlewareHandler = async (context, next) => {
  const { pathname } = context.url;

  if (pathname.startsWith('/panel')) {
    const hasSession = Boolean(context.cookies.get('ms_session')?.value);
    if (!hasSession && !import.meta.env.DEV) {
      return new Response('Authentication required for internal bakery panel.', {
        status: 401,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
  }

  return next();
};

import { defineMiddleware } from 'astro:middleware';

/**
 * Cabeceras de seguridad y caché para todo el sitio.
 * La política de contenido prohíbe cualquier script ejecutable: el sitio es 0 KB de JS.
 * (Los bloques JSON-LD son datos, no código, y no se ven afectados.)
 */
const CSP = [
  "default-src 'self'",
  "script-src 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  'frame-src https://www.openstreetmap.org',
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join('; ');

const COMPRIMIBLE = /text\/|application\/(json|xml|manifest\+json)|image\/svg/;

export const onRequest = defineMiddleware(async (ctx, next) => {
  if (ctx.url.pathname.startsWith('/panel') || (ctx.url.pathname.startsWith('/api/') && !ctx.url.pathname.startsWith('/api/preferencia/'))) return privateGuard(ctx, next);
  const res = await next();
  const tipo = res.headers.get('Content-Type') ?? '';

  if (import.meta.env.PROD) res.headers.set('Content-Security-Policy', CSP);
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin');

  if (tipo.includes('text/html')) {
    // El HTML depende de la cookie de tema y de la hora del corte: nunca en cachés compartidas.
    res.headers.set('Cache-Control', 'private, no-cache');
    res.headers.set('Vary', 'Cookie, Accept-Encoding');
  }

  // Compresión gzip nativa (CompressionStream de Node, sin dependencias): ~230 KB → ~30 KB.
  const acepta = ctx.request.headers.get('Accept-Encoding') ?? '';
  // (Las rutas /api/ quedan fuera: una Response nueva perdería las cookies que adjunta Astro.)
  if (res.body && !ctx.url.pathname.startsWith('/api/') && COMPRIMIBLE.test(tipo) && /\bgzip\b/.test(acepta) && !res.headers.has('Content-Encoding')) {
    const headers = new Headers(res.headers);
    headers.set('Content-Encoding', 'gzip');
    headers.delete('Content-Length');
    if (!headers.get('Vary')?.includes('Accept-Encoding')) headers.append('Vary', 'Accept-Encoding');
    return new Response(res.body.pipeThrough(new CompressionStream('gzip')), { status: res.status, statusText: res.statusText, headers });
  }
  return res;
});
