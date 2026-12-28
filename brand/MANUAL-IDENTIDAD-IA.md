---
brand: "María Sabina Panadería"
version: "2.0"
date: "2026-12-20"
location: "Durango, México"
business_model: "B2B (Hoteles, restaurantes, cafeterías y tiendas especializadas)"
inspiration: "María Sabina y gráfica editorial mexicana de la época de la Revolución (linograbado y xilografía)"
status: "oficial"
forbidden_terms:
  - "Obrador"
  - "Psicodélico"
  - "Alucinógeno"
logo_dir: "brand/"
logo_files:
  raw: "brand/logo-raw.png"
  principal: "brand/logo-principal.png"
  negativo: "brand/logo-negativo.png"
  monocromo: "brand/logo-monocromo.png"
  vector_svg: "brand/logo-maria-sabina.svg"
palette:
  parchment_primary: "#F5EFE6"
  parchment_bg: "#F6EFE4"
  parchment_surface: "#EFE4D4"
  white_pure: "#FFFFFF"
  charcoal: "#1C1917"
  coffee_earth: "#6E4E37"
  coffee_muted: "#8C6A4E"
  botanical_green: "#2F5238"
  botanical_green_hover: "#4A7253"
  kraft_approx: "#CBB59B"
fonts:
  display: "Libre Baskerville"
  sans: "Inter"
  mono: "JetBrains Mono"
---

# Manual de Identidad Visual — María Sabina Panadería (Edición IA v2.0)

> Documento normativo estructurado para que agentes de inteligencia artificial, desarrolladores front-end y diseñadores produzcan interfaces web, empaques B2B, etiquetas, papelería, fotografía editorial y merchandising con consistencia exacta y cero ambigüedad.

---

## 1. ADN de Marca y Reglas Verbales

- **Nombre oficial:** `MARÍA SABINA PANADERÍA` (siempre con tilde en ambas `Í`: `MARÍA` y `PANADERÍA`).
- **Origen y operación:** Panadería artesanal B2B ubicada en Durango, México. Abastece a restaurantes, cafeterías de especialidad, hoteles boutique y comercios gastronómicos.
- **Referente cultural:** Homenaje sobrio y editorial a María Sabina (curandera mexicana cuya memoria se enmarca en la estética de grabado mexicano de principios del siglo XX y la época de la Revolución). El lenguaje visual se basa en xilografía y linograbado de masas sólidas, botánica de sierra y espigas de trigo.
- **Término prohibido:** Queda **estrictamente prohibido** usar la palabra `Obrador` en cualquier titular, logotipo, etiqueta, interfaz web, empaque o pieza comercial. Utilizar únicamente `Panadería`, `Taller de pan` (si se requiere contexto descriptivo) o `Producción`.

### 1.1 Pilares de marca
1. **Oficio y constancia:** Fermentación natural, recetas repetibles y puntualidad de entrega para operaciones B2B.
2. **Herencia gráfica mexicana:** Contraste editorial de alto nivel inspirado en el grabado en linóleo (claroscuro digno, sin folclore artificial ni caricatura).
3. **Soberanía botánica:** Espigas de trigo y hojas medicinales integradas con sobriedad; cero clichés psicodélicos.
4. **Rigor técnico:** Trazabilidad por lote, horneado diario documentado y transparencia en pesos, horarios y folios.

### 1.2 Voz y tono
- **SÍ:** Directo, cálido, editorial, respetuoso, técnico cuando informa lotes/pesos/horarios, español neutro profesional.
- **NO:** Jerga regional informal, exclamaciones exageradas, diminutivos comerciales, misticismo teatral ni estética psicodélica.

---

## 2. Inventario Oficial de Logotipos (`brand/`)

El logotipo v2.0 es un **camafeo ovalado de grabado en linóleo** flanqueado por dos espigas de trigo (`#6E4E37`) y hojas botánicas (`#2F5238`), acompañado del imagotipo tipográfico `MARÍA SABINA` (serif editorial) y `PANADERÍA` (sans-serif con tracking amplio).

| Archivo | Dimensiones / Formato | Modo de Color | Fondo Nativo | Uso Obligatorio |
|---|---|---|---|---|
| `brand/logo-principal.png` | `2048×2048` px · PNG RGBA (`colorType=6`) | 3 tintas (`#1C1917`, `#6E4E37`, `#2F5238`) | Transparente (`alpha=0`) | Web en modo claro, papelería en pergamino/blanco, etiquetas a color, presentaciones PDF |
| `brand/logo-negativo.png` | `2048×2048` px · PNG RGBA (`colorType=6`) | 1 tinta (`#F5EFE6`) | Transparente (`alpha=0`) | **Web en modo oscuro**, cabeceras `#1C1917`, fondos `#2F5238`, mandiles carbón, tarjetas oscuras, tazas mate |
| `brand/logo-monocromo.png` | `2048×2048` px · PNG RGBA (`colorType=6`) | 1 tinta (`#1C1917`) | Transparente (`alpha=0`) | Cajas de cartón kraft, bolsas de papel, sellos de goma, serigrafía a una tinta en tote bags y etiquetas kraft |
| `brand/logo-maria-sabina.svg` | `viewBox="0 0 1000 1000"` · SVG XML | 3 tintas en capas semánticas | Transparente | Uso web escalable en claro, edición en Illustrator/Figma, favicons maestros y corte en vinil |
| `brand/logo-raw.png` | `1024×1024` px · PNG RGB (`colorType=2`) | 3 tintas sobre blanco puro | `#FFFFFF` sólido | Archivo maestro de respaldo para revisión o flujos que no admiten canal alfa |

### 2.1 Capas semánticas de `brand/logo-maria-sabina.svg`
- `retrato-maria-sabina` (contenedor del camafeo y espigas)
  - `retrato-trazo-carbon` (`fill="#1C1917"`): marco ovalado, sombras del rostro, pliegues profundos del rebozo y contorno principal (con *print-trap* de 1 px bajo el café para evitar rendijas).
  - `retrato-acento-cafe` (`fill="#6E4E37"`): trenzas, volumen cálido del rebozo y espigas de trigo.
- `botanica-hojas` (`fill="#2F5238"`): hojas botánicas simétricas en la base de las espigas.
- `tipografia-maria-sabina` (`fill="#1C1917"`): nombre principal `MARÍA SABINA`.
- `subtitulo-panaderia` (`fill="#6E4E37"`): descriptor `PANADERÍA`.

### 2.2 Regla crítica de modo negativo (prohibido invertir por CSS)
> **REGLA BLOQUEANTE PARA IA:** Nunca aplicar `filter: invert(1)` ni recolorear `logo-principal.png` a `#F5EFE6` para usarlo sobre fondos oscuros. En este diseño de linograbado, la tinta positiva representa **sombras y contornos**, mientras que `brand/logo-negativo.png` fue vectorizado desde un maestro negativo independiente donde `#F5EFE6` representa **luces talladas sobre piel, trenzas y rebozo**. Invertir el archivo positivo produce un efecto "radiografía" inaceptable.

### 2.3 Matriz determinística de selección
- Fondo `#F5EFE6`, `#F6EFE4`, `#EFE4D4` o `#FFFFFF` → `brand/logo-principal.png` (o `brand/logo-maria-sabina.svg`).
- Fondo `#1C1917`, `#2F5238` o fotografía oscura → `brand/logo-negativo.png`.
- Fondo kraft (`#CBB59B`), impresión térmica/láser 1 tinta, sello de goma o serigrafía monocroma → `brand/logo-monocromo.png`.
- `brand/logo-monocromo.png` invierte únicamente el interior elíptico del camafeo con un filete blanco de separación para conservar íntegras las trenzas, el arete y los pliegues del rebozo sin empastarse.

---

## 3. Geometría, Área de Resguardo y Tamaños Mínimos

- **Unidad base (`x`):** Altura de la letra mayúscula `M` en `MARÍA SABINA`.
- **Área de resguardo (clearspace):** Mínimo **`1x`** libre en los cuatro lados exteriores del conjunto. No colocar textos, bordes, fotografías ruidosas ni íconos dentro de ese perímetro.
- **Tamaños mínimos obligatorios:**
  - **Digital (escritorio / móvil):** `120 px` de ancho mínimo para el logotipo completo (altura recomendada en navbar: `48 px` a `64 px`). Por debajo de `48 px` usar únicamente el monograma/camafeo recortado sin subtítulo.
  - **Impresión offset / digital / etiquetas:** `35 mm` de ancho mínimo en papel estucado o algodón.
  - **Kraft corrugado / serigrafía textil / sello de goma:** `45 mm` de ancho mínimo para asegurar legibilidad de las líneas finas del linograbado.

---

## 4. Sistema Cromático (Regla 60 / 30 / 10)

### 4.1 Paleta oficial con equivalencias

| Rol | Nombre | Proporción | HEX | RGB | CMYK aprox. | Pantone aprox. | Uso |
|---|---|---|---|---|---|---|---|
| Base clara | Pergamino Marca | 60% | `#F5EFE6` | `245, 239, 230` | `3, 5, 10, 0` | `7527 C` | Tinta de logo negativo, fondos editoriales y etiquetas |
| Fondo web | Pergamino Fondo | 60% | `#F6EFE4` | `246, 239, 228` | `2, 4, 10, 0` | `7527 C` | Fondo principal de páginas web en modo claro |
| Superficie | Arena Pergamino | 60% | `#EFE4D4` | `239, 228, 212` | `5, 9, 16, 0` | `7500 C` | Tarjetas, tablas alternadas y bloques secundarios |
| Neutro puro | Blanco Puro | Auxiliar | `#FFFFFF` | `255, 255, 255` | `0, 0, 0, 0` | — | Fondo de `logo-raw.png` y alto contraste |
| Tinta primaria | Carbón | 30% | `#1C1917` | `28, 25, 23` | `72, 68, 67, 84` | `Black 6 C` | Texto principal, modo oscuro, trazos del logo y uniformes |
| Acento cálido | Café Tierra | 30% | `#6E4E37` | `110, 78, 55` | `35, 58, 72, 42` | `7518 C` | Espigas, rebozo, subtítulo `PANADERÍA`, bordes sutiles |
| Acento suave | Café Claro | Auxiliar | `#8C6A4E` | `140, 106, 78` | `30, 48, 64, 24` | `7516 C` | Metadatos secundarios, íconos y separadores |
| Acento funcional | Verde Botánico | 10% | `#2F5238` | `47, 82, 56` | `72, 34, 68, 42` | `554 C` | Hojas botánicas del logo, CTA principal de WhatsApp y estados activos |
| Hover CTA | Verde Hoja | Auxiliar | `#4A7253` | `74, 114, 83` | `64, 24, 60, 20` | `5555 C` | Estado `:hover` de botones `#2F5238` |
| Sustrato físico | Kraft Natural | Empaque | `#CBB59B` | `203, 181, 155` | `16, 26, 39, 4` | `7502 C` | Referencia de cartón corrugado y bolsas sin blanquear |

### 4.2 Contrastes verificados (WCAG 2.1)
- `#1C1917` sobre `#F5EFE6` → **15.5:1 (AAA)** ✅ texto cuerpo y titulares.
- `#F5EFE6` sobre `#1C1917` → **15.5:1 (AAA)** ✅ modo oscuro y `logo-negativo.png`.
- `#FFFFFF` sobre `#2F5238` → **8.9:1 (AAA)** ✅ botones CTA de WhatsApp.
- `#F5EFE6` sobre `#2F5238` → **7.8:1 (AAA)** ✅ `logo-negativo.png` sobre verde botánico.
- `#6E4E37` sobre `#F5EFE6` → **6.2:1 (AA+)** ✅ subtítulos y etiquetas.
- `#6E4E37` sobre `#1C1917` → **2.5:1 (NO APTO)** ❌ nunca usar café sobre carbón para texto.

### 4.3 Tokens CSS copiables
```css
:root {
  /* 60% Superficies claras */
  --ms-parchment: #F5EFE6;
  --ms-bg: #F6EFE4;
  --ms-surface: #EFE4D4;
  --ms-white: #FFFFFF;

  /* 30% Tintas estructurales */
  --ms-charcoal: #1C1917;
  --ms-coffee: #6E4E37;
  --ms-coffee-muted: #8C6A4E;

  /* 10% Acento botánico / CTA */
  --ms-botanical: #2F5238;
  --ms-botanical-hover: #4A7253;

  /* Tipografía */
  --font-display: 'Libre Baskerville', 'Baskerville', 'Georgia', serif;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', 'Menlo', monospace;
}
```

### 4.4 Tokens JSON copiables
```json
{
  "brand": "María Sabina Panadería",
  "version": "2.0",
  "color": {
    "parchment": "#F5EFE6",
    "bg": "#F6EFE4",
    "surface": "#EFE4D4",
    "white": "#FFFFFF",
    "charcoal": "#1C1917",
    "coffee": "#6E4E37",
    "coffeeMuted": "#8C6A4E",
    "botanical": "#2F5238",
    "botanicalHover": "#4A7253"
  },
  "font": {
    "display": "Libre Baskerville, Baskerville, Georgia, serif",
    "sans": "Inter, -apple-system, Helvetica Neue, sans-serif",
    "mono": "JetBrains Mono, SF Mono, Menlo, monospace"
  },
  "logo": {
    "principal": "brand/logo-principal.png",
    "negativo": "brand/logo-negativo.png",
    "monocromo": "brand/logo-monocromo.png",
    "svg": "brand/logo-maria-sabina.svg",
    "raw": "brand/logo-raw.png"
  }
}
```

---

## 5. Sistema Tipográfico Oficial (Tipo de Fuente)

El sistema combina **tres familias de licencia abierta (SIL Open Font License, Google Fonts)** con soporte completo para diacríticos del español (`Á É Í Ó Ú Ñ Ü á é í ó ú ñ ü ¿ ¡`).

### 5.1 Familias tipográficas y propósito

| Rol | Fuente Oficial | Pesos Autorizados | Fallback Local / Impresión | Licencia | Uso Obligatorio |
|---|---|---|---|---|---|
| **Display / Titulares** | `Libre Baskerville` | `400`, `400 Italic`, `700` | `Baskerville`, `Georgia`, `serif` | SIL OFL (Google Fonts) | H1–H3, portadas, nombres de producto, citas editoriales; dialoga con la serif de `MARÍA SABINA` |
| **UI / Cuerpo** | `Inter` | `400`, `500`, `600`, `700` | `-apple-system`, `Helvetica Neue`, `sans-serif` | SIL OFL (Google Fonts) | Párrafos, navegación, fichas B2B, tablas, etiquetas y subtítulos en mayúsculas con tracking (`+0.14em` a `+0.18em`) |
| **Datos / Folios B2B** | `JetBrains Mono` | `400`, `500` | `SF Mono`, `Menlo`, `monospace` | SIL OFL (Google Fonts) | Códigos `LOTE-YYYYMMDD`, folios `REM-YYYYMMDD-NNN`, pesos (`600 g`), precios y horarios (`04:30 HRS`); requiere `tabular-nums` |

### 5.2 Carga de fuentes (Google Fonts HTML)
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap"
  rel="stylesheet"
/>
```

### 5.3 Configuración Tailwind CSS (`tailwind.config`)
```js
fontFamily: {
  display: ['"Libre Baskerville"', 'Baskerville', 'Georgia', 'serif'],
  sans: ['Inter', '-apple-system', '"Helvetica Neue"', 'sans-serif'],
  mono: ['"JetBrains Mono"', '"SF Mono"', 'Menlo', 'monospace'],
}
```

### 5.4 Escala tipográfica normativa

| Nivel | Familia | Peso | Tamaño (px / rem) | Interlineado | Tracking | Transformación |
|---|---|---|---|---|---|---|
| `Display / Hero H1` | `Libre Baskerville` | `700` | `48–56 px` / `3–3.5 rem` | `1.10` | `-0.02em` | Oración |
| `Título Sección H2` | `Libre Baskerville` | `400` / `700` | `32–36 px` / `2–2.25 rem` | `1.18` | `-0.015em` | Oración |
| `Subtítulo H3` | `Libre Baskerville` | `400` | `22–24 px` / `1.375–1.5 rem` | `1.28` | `-0.01em` | Oración |
| `Overline / Descriptor` | `Inter` | `500` / `600` | `11–12 px` / `0.6875–0.75 rem` | `1.20` | `+0.16em` | `MAYÚSCULAS` |
| `Cuerpo Principal` | `Inter` | `400` | `15–16 px` / `0.9375–1 rem` | `1.60` | `0` | Normal |
| `Ficha / Tabla UI` | `Inter` | `400` / `500` | `13–14 px` / `0.8125–0.875 rem` | `1.45` | `0` | Normal |
| `Folio / Lote / Peso` | `JetBrains Mono` | `500` | `11–13 px` / `0.6875–0.8125 rem` | `1.35` | `+0.04em` | `tabular-nums` |

### 5.5 Prohibiciones tipográficas
- Nunca usar fuentes script, caligráficas, góticas, brush, cómic ni decorativas tipo "vintage saloon".
- Nunca omitir tildes en `MARÍA`, `SABINA` o `PANADERÍA`.
- Nunca aplicar `JetBrains Mono` para párrafos largos; reservar exclusivamente para datos numéricos, lotes, fechas, horas, precios y códigos técnicos.
- Nunca estirar horizontalmente (`scaleX`) ni comprimir el tracking de `Libre Baskerville` por debajo de `-0.03em`.

---

## 6. Aplicaciones Físicas, Empaque y Merchandising B2B

| Aplicación | Sustrato y Acabado | Variante de Logo | Tamaño Mínimo / Ubicación | Tinta / Técnica |
|---|---|---|---|---|
| **Caja de reparto B2B** | Cartón kraft corrugado flauta E/B sin blanquear (`40×30×18 cm` y `60×40×22 cm`) | `logo-monocromo.png` | `140–180 mm` en tapa superior y frente lateral | Flexografía o serigrafía base agua `#1C1917` |
| **Bolsa baguette / hogaza** | Papel kraft verjurado `70–90 g/m²` sin blanquear, grado alimenticio | `logo-monocromo.png` | `70–90 mm` centrado en el tercio superior | Sello de goma o flexografía `#1C1917` |
| **Etiqueta de lote B2B** | Papel algodón o verjurado `#F5EFE6` adhesivo mate (`90×60 mm`) | `logo-principal.png` | `35 mm` superior izquierdo | Impresión digital 3 tintas + lote térmico/manual `#1C1917` |
| **Sello circular de cierre** | Adhesivo mate kraft o `#1C1917` (`Ø 45 mm`) | `logo-monocromo.png` o `logo-negativo.png` | `Ø 34 mm` centrado | Offset / digital 1 tinta |
| **Sello de goma madera** | Madera dura torneada + caucho grabado láser (`65×75 mm`) | `logo-monocromo.png` | `55 mm` ancho mínimo | Almohadilla de tinta carbón `#1C1917` |
| **Mandil de panadero** | Lona gruesa lavada `#1C1917` (`340 g/m²`) con correas de piel y herrajes latón mate | `logo-negativo.png` | `130–150 mm` centrado en peto | Serigrafía por descarga o plastisol suave `#F5EFE6` |
| **Tote bag promocional** | Manta / lona de algodón crudo sin blanquear (`38×42 cm`, `280 g/m²`) | `logo-monocromo.png` | `160–190 mm` centrado | Serigrafía textil `#1C1917` |
| **Taza / gorra staff** | Cerámica o peltre mate `#1C1917` (`325 ml`) / gorra lona carbón | `logo-negativo.png` | Taza: `55 mm` · Gorra: parche bordado o DTF `50 mm` | Transfer cerámico vitrificado / DTF `#F5EFE6` |
| **Tarjeta B2B** | Algodón `400 g/m²` (`90×50 mm`) | Frente: `logo-negativo.png` en `#1C1917` · Reverso: `#F5EFE6` | `38 mm` centrado | Offset mate o golpe en seco |
| **Nota de remisión B2B** | Papel bond natural o pergamino `100 g/m²` (media carta / A5) | `logo-principal.png` | `40 mm` superior izquierdo | Folio `REM-YYYYMMDD-NNN` en `JetBrains Mono` |

### 6.1 Campos obligatorios de etiqueta de lote B2B
1. Logotipo (`brand/logo-principal.png` en `#F5EFE6` o `brand/logo-monocromo.png` en kraft).
2. Nombre del producto en `Libre Baskerville` (ej. `Ciabatta de Masa Madre`).
3. Código de trazabilidad en `JetBrains Mono`: `LOTE-YYYYMMDD-XX`.
4. Peso neto en `JetBrains Mono` (`tabular-nums`): ej. `600 G`.
5. Hora de salida de horno en `JetBrains Mono`: ej. `04:30 HRS`.
6. Origen y conservación en `Inter`: `Durango, México · Conservar en lugar fresco y seco`.

---

## 7. Dirección Fotográfica y Reglas de Prompting

Alineado con `fotografia/README.md` y la galería B2B en `brand/resources/GALLERY-SPEC.md`. El sistema opera con **dos registros complementarios**:

- **Registro atmosférico editorial (`hero/` y `secciones/`, `16:9`):** estética de panadería mexicana contemporánea inspirada en María Sabina — horno de piedra y leña, brasas de carbón, humo/copal sutil, hierbas de sierra, trigo seco y presencia humana (manos o perfil lateral) portando mandil carbón `#1C1917` con el logo `brand/logo-negativo.png` aplicado de forma sutil.
- **Registro gastronómico de catálogo (`catalogo/`, `4:3`):** fotografía de estudio limpia sobre piedra volcánica, pizarra oscura o madera carbonizada con vapor real, corteza/miga creíble e ingredientes/hierbas culinarias (romero, canela, anís estrella, nuez, piloncillo). **100% libre de logotipos, texto o marcas de agua.**
- **Iluminación y óptica:** luz natural lateral o resplandor contenido de brasas; sombras carbón (`#1C1917`), luces de harina/pergamino (`#F5EFE6`), grano fino; `35 mm` para escenas amplias y `50 mm` para detalle de producto; cero virado naranja artificial.
- **Prohibiciones:** sin texto incrustado en el maestro fotográfico, sin marcos, sin clichés psicodélicos ni disfraces folclóricos.
- **Transparencia editorial:** si una imagen se genera con IA, identificarla como *imagen editorial conceptual* y nunca presentarla como evidencia documental de instalaciones o equipo real.

---

## 8. Usos Prohibidos (No Hacer)

1. Distorsionar, estirar o inclinar las proporciones del logotipo.
2. Invertir por filtro CSS (`filter: invert()`) `logo-principal.png` para fondos oscuros.
3. Alterar la paleta oficial (neones, dorados metálicos falsos, degradados, sombras paralelas o contornos externos).
4. Omitir acentos ortográficos (`MARIA` sin `Í`, `PANADERIA` sin `Í`).
5. Agregar la palabra `Obrador`, lemas no autorizados o símbolos psicodélicos.
6. Colocar el logotipo sobre fotografías complejas sin un fondo sólido o degradado sutil de alto contraste (`>= 7:1`).
7. Reducir el logotipo completo por debajo de `120 px` en digital o `35 mm` en papel (`45 mm` en kraft/sello).

---

## 9. Checklist Binario Pre-Entrega para Agentes de IA

- [ ] ¿Se usó el archivo exacto de `brand/` según el color del fondo (`principal`, `negativo` o `monocromo`)?
- [ ] ¿En modo oscuro se usó `brand/logo-negativo.png` sin aplicar `filter: invert()`?
- [ ] ¿Se conservaron exactamente las tildes en `MARÍA SABINA` y `PANADERÍA`?
- [ ] ¿Se eliminó por completo la palabra prohibida `Obrador`?
- [ ] ¿Se respetó la proporción cromática 60/30/10 (`#F5EFE6` / `#1C1917` + `#6E4E37` / `#2F5238`)?
- [ ] ¿Se aplicaron `Libre Baskerville` (Display), `Inter` (UI/Cuerpo) y `JetBrains Mono` (`tabular-nums`, datos/folios)?
- [ ] ¿Todos los textos alcanzan contraste WCAG AA mínimo (`>= 4.5:1`)?
- [ ] ¿Se respetó el área de resguardo `1x` y el tamaño mínimo?
