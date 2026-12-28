/**
 * Textos de proceso, historia y preguntas frecuentes.
 * Los mismos pares de FAQ generan el HTML visible y el JSON-LD `FAQPage` (deben ser idénticos).
 */

export interface Paso {
  numero: string;
  titulo: string;
  hora: string;
  texto: string;
  detalle: string;
}

export const proceso: readonly Paso[] = [
  {
    numero: '01',
    titulo: 'Confirmación',
    hora: 'Hasta las 18:00',
    texto: 'Hasta las 18:00 inclusive, tu pedido entra al horneado de mañana.',
    detalle: 'Después del corte pasa normalmente al ciclo posterior. Así cada pieza tiene su masa, su reposo y su lugar en el horno.',
  },
  {
    numero: '02',
    titulo: 'Horneado',
    hora: '4:00 AM',
    texto: 'El horno de leña arranca a las 4:00 AM, antes de que despierte la ciudad.',
    detalle: 'Es la hora de horneado, no una hora prometida de reparto. La entrega se acuerda contigo al confirmar.',
  },
  {
    numero: '03',
    titulo: 'Entrega',
    hora: 'Con remisión',
    texto: 'Recibes tu pan con una remisión foliada que respalda cada entrega.',
    detalle: 'Cada nota lleva un folio único y consecutivo para que tu cocina y tu contabilidad cuadren sin dudas.',
  },
];

export const folioEjemplo = 'REM-20261202-001';

export const historia = {
  titulo: 'Un nombre que se hornea con respeto',
  parrafos: [
    'El nombre honra la memoria de María Sabina, la sabia mazateca de Huautla de Jiménez, en la Sierra Mazateca de Oaxaca. De su tierra tomamos lo que cabe en un horno: el fuego encendido antes del alba, las hierbas de monte y la paciencia de quien sabe esperar.',
    'Nuestro taller de pan está en Durango. Aquí horneamos con leña y carbón para restaurantes, cafeterías, hoteles y distribuidores que necesitan un pan que llegue igual el lunes que el sábado.',
    'No tenemos sucursales en Oaxaca ni parentesco con su familia: es un homenaje. La única promesa que hacemos con su nombre es la del oficio bien hecho, la calidad constante y un servicio en el que puedes confiar a las seis de la mañana.',
  ],
  cita: 'Masa con tiempo, fuego con oficio y pan con palabra.',
  pilares: [
    { titulo: 'Calidad repetible', texto: 'Mismas recetas, mismos pesos y misma corteza en cada entrega.' },
    { titulo: 'Servicio puntual', texto: 'Corte claro a las 18:00 y horneado diario a las 4:00 AM.' },
    { titulo: 'Trazabilidad', texto: 'Remisión foliada por entrega, sin notas perdidas.' },
  ],
} as const;

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const preguntas: readonly Pregunta[] = [
  {
    pregunta: '¿Puedo combinar pan salado y dulce en un pedido?',
    respuesta: 'Sí. Puedes combinar pan salado de diario y especialidades dulces en el mismo pedido.',
  },
  {
    pregunta: '¿A qué hora cierra la confirmación para mañana?',
    respuesta: 'Confirma a más tardar a las 18:00, hora de Durango, para el horneado de mañana a las 4:00 AM.',
  },
  {
    pregunta: '¿Qué pasa si confirmo mi pedido después de las 18:00?',
    respuesta: 'Después del corte de las 18:00 tu pedido pasa normalmente al siguiente ciclo de horneado, es decir, a pasado mañana.',
  },
  {
    pregunta: '¿Cómo hago un pedido?',
    respuesta: 'Escríbenos por WhatsApp Business con tu negocio, las piezas y las cantidades. Te confirmamos disponibilidad y la entrega en la misma conversación.',
  },
  {
    pregunta: '¿A quién le venden?',
    respuesta: 'Horneamos para negocios en Durango: restaurantes, cafeterías, hoteles, comedores y distribuidores. No tenemos mostrador de venta al público.',
  },
  {
    pregunta: '¿Por qué no hay precios en el sitio?',
    respuesta: 'Porque cada negocio tiene volúmenes y frecuencias distintas. Los precios se acuerdan por cliente y te los compartimos al consultar por WhatsApp Business.',
  },
  {
    pregunta: '¿Qué comprobante recibo en cada entrega?',
    respuesta: 'Cada entrega lleva una remisión foliada con formato REM-AAAAMMDD-NNN, por ejemplo REM-20261202-001.',
  },
];
