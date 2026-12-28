import type { APIRoute } from 'astro';
import { site } from '../config/site.ts';

export const prerender = false;

export const GET: APIRoute = () =>
  Response.json(
    {
      name: site.nombre,
      short_name: site.nombreCorto,
      description: site.descripcion,
      lang: site.idioma,
      start_url: '/',
      display: 'browser',
      background_color: '#F6EFE4',
      theme_color: '#1C1917',
      icons: [
        { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
