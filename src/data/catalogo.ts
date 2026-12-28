/**
 * Catálogo curado: fichas de lectura, no de compra (sin precios ni carrito).
 * Las fotos se buscan en /img/catalogo/<slug>-<ancho>.(avif|webp); si aún no existen,
 * la ficha muestra la ilustración en linograbado y el rótulo «Fotografía en camino».
 * Para activar una foto: colócala en brand/resources/catalogo/, corre `npm run images`
 * y cambia `foto` a `true`.
 */
export type Linea = 'salado' | 'dulce';

export type Forma =
  | 'croissant' | 'chapata' | 'hogaza' | 'baguette' | 'concha' | 'oreja'
  | 'muerto' | 'rol' | 'beso' | 'cochinito' | 'hojaldre';

export interface Pan {
  slug: string;
  nombre: string;
  linea: Linea;
  forma: Forma;
  resumen: string;
  uso: string;
  notas: readonly string[];
  temporada?: string;
  foto: boolean;
  /** Descripción de la fotografía (accesibilidad y Google Imágenes). */
  alt: string;
}

export const lineas: Record<Linea, { titulo: string; codigo: string; descripcion: string }> = {
  salado: {
    titulo: 'Pan salado de diario',
    codigo: 'daily_savory',
    descripcion:
      'La base de tu servicio: piezas de corteza firme y miga abierta que sostienen un emplatado, acompañan la sopa y llegan cada mañana con la misma forma y el mismo peso.',
  },
  dulce: {
    titulo: 'Especialidades dulces',
    codigo: 'sweet_special',
    descripcion:
      'Pan dulce mexicano y laminados para desayunos, cafetería y sobremesa. Recetas de canela, piloncillo y nuez de la región, con charolas de temporada.',
  },
};

export const catalogo: readonly Pan[] = [
  {
    slug: 'chapata', nombre: 'Chapata de masa madre', linea: 'salado', forma: 'chapata',
    resumen: 'Alveolos irregulares, corteza enharinada y miga húmeda.',
    uso: 'Sándwich de carta, tabla de entrada y pan de mesa para aceite de oliva.',
    notas: ['Fermentación lenta', 'Corteza fina', 'Ideal para tostar'], foto: true,
    alt: 'Dos chapatas enharinadas sobre lino, una cortada para mostrar la miga de alveolos irregulares, con una rama de romero',
  },
  {
    slug: 'pan-masa-madre', nombre: 'Hogaza de masa madre', linea: 'salado', forma: 'hogaza',
    resumen: 'Greña marcada, corteza caramelizada al fuego de leña y miga brillante.',
    uso: 'Pan de mesa por rebanada, tostadas de desayuno y acompañamiento de caldos.',
    notas: ['Masa madre natural', 'Horno de leña', 'Larga vida de anaquel'], foto: true,
    alt: 'Hogaza de masa madre de corteza oscura y ampollada, con una rebanada de miga abierta sobre tabla de madera',
  },
  {
    slug: 'baguette', nombre: 'Baguette de oficio', linea: 'salado', forma: 'baguette',
    resumen: 'Costra crujiente, orejas tostadas y miga ligera.',
    uso: 'Servicio de pan en mesa, crostinis y bocadillos de barra.',
    notas: ['Formado a mano', 'Greña en ángulo', 'Corte limpio'], foto: true,
    alt: 'Tres baguettes doradas con greña en ángulo sobre una charola de hierro, junto a una espiga de trigo',
  },
  {
    slug: 'croissant', nombre: 'Croissant de mantequilla', linea: 'dulce', forma: 'croissant',
    resumen: 'Laminado en capas visibles, interior de panal y dorado parejo.',
    uso: 'Desayuno de hotel, cafetería de especialidad y brunch.',
    notas: ['Mantequilla', 'Laminado a mano', 'Hojaldrado abierto'], foto: true,
    alt: 'Croissant de mantequilla entero y otro partido que muestra su interior de panal, sobre pizarra y lino',
  },
  {
    slug: 'conchas', nombre: 'Conchas de vainilla y cacao', linea: 'dulce', forma: 'concha',
    resumen: 'Costra de azúcar crujiente sobre un bollo suave y perfumado.',
    uso: 'Canasta de desayuno, café de olla y menú de sobremesa.',
    notas: ['Vainilla', 'Cacao', 'Costra marcada a mano'], foto: true,
    alt: 'Cuatro conchas, dos de vainilla y dos de cacao, con canela y trocitos de cacao sobre piedra oscura',
  },
  {
    slug: 'orejas', nombre: 'Orejas caramelizadas', linea: 'dulce', forma: 'oreja',
    resumen: 'Hojaldre en espiral con azúcar tostada y borde quebradizo.',
    uso: 'Acompañamiento de café y vitrina de cafetería.',
    notas: ['Hojaldre', 'Azúcar caramelizada', 'Vida de anaquel larga'], foto: true,
    alt: 'Orejas de hojaldre caramelizadas en espiral sobre pizarra, con una raja de canela',
  },
  {
    slug: 'roles-de-canela', nombre: 'Roles de canela', linea: 'dulce', forma: 'rol',
    resumen: 'Espiral legible, capas tostadas y glaseado ligero, nunca pesado.',
    uso: 'Desayunos, coffee break corporativo y charolas de evento.',
    notas: ['Canela de Ceilán', 'Glaseado fino', 'Charola completa'], foto: true,
    alt: 'Roles de canela en espiral sobre charola oscura, con rajas de canela y anís estrella',
  },
  {
    slug: 'besos-de-nuez', nombre: 'Besos de nuez', linea: 'dulce', forma: 'beso',
    resumen: 'Galleta mantequillosa con nuez del norte y velo de azúcar glass.',
    uso: 'Petit four de sobremesa, cortesía con el café y regalo corporativo.',
    notas: ['Nuez de la región', 'Mantequilla', 'Azúcar glass'], foto: true,
    alt: 'Besos de nuez cubiertos de azúcar glass sobre piedra volcánica, uno mordido, con nueces alrededor',
  },
  {
    slug: 'cochinitos', nombre: 'Cochinitos de piloncillo', linea: 'dulce', forma: 'cochinito',
    resumen: 'Pan especiado de piloncillo y canela, color caoba.',
    uso: 'Café de olla, desayuno tradicional y canasta mexicana.',
    notas: ['Piloncillo', 'Canela', 'Anís estrella'], foto: true,
    alt: 'Cochinitos de piloncillo color caoba sobre pizarra, con un cono de piloncillo, canela y anís estrella',
  },
  {
    slug: 'hojaldres', nombre: 'Hojaldres surtidos', linea: 'dulce', forma: 'hojaldre',
    resumen: 'Empanadas, trenzas y cuadros laminados con capas crujientes.',
    uso: 'Vitrina de cafetería, coffee break y charolas mixtas.',
    notas: ['Laminado', 'Rellenos de temporada', 'Charola mixta'], foto: true,
    alt: 'Charola de hojaldres surtidos: empanadas, trenzas y cuadros laminados dorados',
  },
  {
    slug: 'pan-de-muerto', nombre: 'Pan de muerto', linea: 'dulce', forma: 'muerto',
    resumen: 'Huesos marcados, azúcar fina y aroma de azahar.',
    uso: 'Charola de temporada para restaurantes, hoteles y distribuidores.',
    notas: ['Azahar', 'Mantequilla', 'Por temporada'], temporada: 'Octubre y noviembre', foto: true,
    alt: 'Pan de muerto con huesos marcados y azúcar fina, junto a otro cubierto de ajonjolí, con flores de azahar',
  },
];

export const porLinea = (linea: Linea): Pan[] => catalogo.filter((p) => p.linea === linea);

/** Señal de calidad marcada sobre la foto (x, y en % de la imagen 4:3). */
export interface Senal { x: number; y: number; titulo: string; texto: string }

/** Pieza insignia de cada línea: se muestra en grande con sus señales de calidad. */
export const insignias: Record<Linea, { slug: string; pregunta: string; senales: readonly Senal[] }> = {
  salado: {
    slug: 'pan-masa-madre',
    pregunta: 'Cómo reconocer una buena hogaza',
    senales: [
      { x: 30, y: 39, titulo: 'Greña abierta', texto: 'El corte se levanta y se tuesta: la masa llegó con fuerza al horno.' },
      { x: 24, y: 60, titulo: 'Corteza ampollada', texto: 'Las burbujas finas en la superficie hablan de una fermentación sin prisa.' },
      { x: 75, y: 57, titulo: 'Miga viva', texto: 'Alveolos irregulares y paredes brillantes: ligera por dentro, firme al rebanar.' },
    ],
  },
  dulce: {
    slug: 'croissant',
    pregunta: 'Cómo reconocer un buen croissant',
    senales: [
      { x: 38, y: 62, titulo: 'Interior de panal', texto: 'Celdas abiertas y parejas: la mantequilla quedó entre capas, no dentro de la masa.' },
      { x: 63, y: 37, titulo: 'Capas a la vista', texto: 'Cada pliegue se distingue por fuera y el dorado es profundo, no pálido.' },
      { x: 58, y: 75, titulo: 'Hojuelas que caen', texto: 'Si al partirlo deja migas crujientes en la mesa, el horneado es el correcto.' },
    ],
  },
};
