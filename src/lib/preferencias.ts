import type { AstroCookies } from 'astro';

/**
 * Preferencias del visitante guardadas en cookies propias (estrictamente funcionales).
 * El interruptor de tema y el aviso de cookies son CSS puro; cuando cambian, el CSS pide
 * `/api/preferencia/<clave>` y el servidor responde con la cookie. Cero JavaScript.
 */
export const COOKIE_TEMA = 'ms_tema';
export const COOKIE_AVISO = 'ms_cookies';

export const preferencias = {
  'tema-oscuro': { cookie: COOKIE_TEMA, valor: 'oscuro' },
  'tema-claro': { cookie: COOKIE_TEMA, valor: 'claro' },
  'cookies-ok': { cookie: COOKIE_AVISO, valor: 'ok' },
} as const;

export type ClavePreferencia = keyof typeof preferencias;

export const esClave = (v: string | undefined): v is ClavePreferencia =>
  v !== undefined && Object.hasOwn(preferencias, v);

export function leerPreferencias(cookies: AstroCookies): { oscuro: boolean; cookiesAceptadas: boolean } {
  return {
    oscuro: cookies.get(COOKIE_TEMA)?.value === 'oscuro',
    cookiesAceptadas: cookies.get(COOKIE_AVISO)?.value === 'ok',
  };
}
