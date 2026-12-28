import { site } from '../config/site.ts';

/** Mensajes prellenados: cada CTA abre la conversación con contexto, sin formularios. */
export const mensajes = {
  general: 'Hola, quiero consultar disponibilidad de pan para mi negocio en Durango.',
  manana: 'Hola, quiero confirmar un pedido para el horneado de mañana. Mi negocio es: ',
  distribuidor: 'Hola, me interesa distribuir el pan de María Sabina Panadería en Durango.',
  muestra: 'Hola, me gustaría solicitar una degustación para mi negocio en Durango.',
} as const;

export function whatsappUrl(texto: string = mensajes.general): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function whatsappPan(nombre: string): string {
  return whatsappUrl(`Hola, me interesa ${nombre} para mi negocio en Durango. ¿Qué disponibilidad tienen?`);
}
