import type { MiddlewareHandler } from 'astro';

/**
 * Server-side perimeter guard.
 * Protects internal bakery operations (/panel/*) and private mutation endpoints
 * before any HTML or domain data is serialized to the client.
 */
export const onRequest: MiddlewareHandler = async (context, next) => {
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
