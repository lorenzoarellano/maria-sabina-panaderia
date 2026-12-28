/**
 * Fuente única de verdad del negocio (NAP: nombre, dirección, teléfono).
 * Todo el sitio, el JSON-LD, llms.txt y las páginas legales leen de aquí.
 *
 * ⚠️ DATOS DE DEMOSTRACIÓN para el tutorial de YouTube: teléfono, domicilio y
 * razón social son inventados. Sustituir por los reales antes de publicar.
 */
export const site = {
  nombre: 'María Sabina Panadería',
  nombreCorto: 'María Sabina',
  url: 'https://mariasabinapanaderia.com',
  idioma: 'es-MX',
  lema: 'Pan de oficio',
  descripcion:
    'Panadería artesanal B2B en Durango: pan salado de diario y especialidades dulces horneadas con leña para restaurantes, cafeterías, hoteles y distribuidores. Corte de pedidos 18:00, horneado 4:00 AM.',

  // WhatsApp Business: solo dígitos, formato internacional (52 + 10 dígitos).
  whatsapp: '526181234567',
  telefonoVisible: '+52 618 123 4567',
  correo: 'contacto@mariasabinapanaderia.com',

  direccion: {
    calle: 'Calle Negrete 1010, Zona Centro',
    ciudad: 'Victoria de Durango',
    estado: 'Durango',
    codigoPostal: '34000',
    pais: 'MX',
    paisNombre: 'México',
  },
  geo: { lat: 24.0249, lon: -104.6676 },
  zonaHoraria: 'America/Monterrey', // Durango usa la hora del centro (sin horario de verano).

  operacion: {
    corte: '18:00',
    corteMinutos: 18 * 60,
    horno: '04:00',
    dias: 'Lunes a sábado',
  },

  legal: {
    responsable: 'María Sabina',
    razonSocial: 'María Sabina S.A. de C.V.',
    correoPrivacidad: 'contacto@mariasabinapanaderia.com',
    actualizado: '2026-12-20',
  },
} as const;

export type Site = typeof site;

export const direccionCompleta = `${site.direccion.calle}, ${site.direccion.codigoPostal} ${site.direccion.ciudad}, ${site.direccion.estado}, ${site.direccion.paisNombre}`;
