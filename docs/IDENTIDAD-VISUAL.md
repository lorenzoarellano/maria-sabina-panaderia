# María Sabina Panadería — Manual de Identidad Visual

> Sistema de identidad visual para **María Sabina Panadería** (Dark Bakery B2B en Durango, México), alineado con las especificaciones de producto en [`SPEC.md`](./SPEC.md) y construido sobre el logotipo oficial en [`assets/brand/`](../assets/brand/).

| Atributo | Especificación |
| --- | --- |
| **Marca** | María Sabina Panadería — Panadería artesanal B2B (`Durango, México`) |
| **Referencia estética** | Grabado editorial mexicano (finales del Porfiriato, Revolución Mexicana y siglo XX en Huautla de Jiménez, Oaxaca) |
| **Regla cromática** | Sistema `60 / 30 / 10` (pergamino harina / carbón y cafés secos / verde curandera herbal) |
| **Pareja tipográfica** | `Libre Baskerville` (editorial) + `Inter` (catálogo B2B y tablas) + `JetBrains Mono` (folios `REM-YYYYMMDD-NNN`) |
| **Lámina resumen** | [`docs/brand-board-maria-sabina.png`](./brand-board-maria-sabina.png) (16:9) |

---

## 1. Esencia Histórica y Dirección de Arte

La identidad visual traduce el legado histórico de **María Sabina** (Huautla de Jiménez, Oaxaca) al contexto contemporáneo de un obrador B2B en **Durango, México**. Se apoya en la sobriedad del grabado editorial mexicano de finales del Porfiriato y principios del siglo XX: trazos firmes, jerarquía tipográfica clásica y autoridad artesanal sin ornamentos folclóricos recargados ni estética comercial genérica.

Cada decisión gráfica responde a las dos entregas de [`SPEC.md`](./SPEC.md): transmitir confianza editorial a chefs y distribuidores en la web pública (`0 KB JS`) y sostener legibilidad operativa de alta densidad en el panel privado y en las notas de remisión impresas.

### 1.1 Referencia Cultural e Histórica (Huautla de Jiménez y Sierra Mazateca)

En su vida cotidiana y durante sus ceremonias nocturnas («veladas») en Huautla de Jiménez, María Sabina estuvo rodeada de elementos sagrados de la naturaleza y del sincretismo religioso mazateco:

| Contexto | Elemento | Detalle cultural de referencia |
| --- | --- | --- |
| **Rituales y altar («veladas»)** | **Hongos sagrados («niños santos»)** | Especies psilocibias tradicionales (*pajarito*, *San Isidro*, *derrumbe* y *San Pedro*) como centro de sus ceremonias de sanación. |
| **Rituales y altar («veladas»)** | **Plantas medicinales y enteógenas** | *Hoja de la pastora* (*Salvia divinorum*), semillas de manto de cielo (*ololiuqui*) y *flor de la virgen*. |
| **Rituales y altar («veladas»)** | **Copal e incienso** | Resina aromática quemada para limpiar el espacio y purificar los hongos antes de ingerirlos. |
| **Rituales y altar («veladas»)** | **Imágenes religiosas y velas** | Altar doméstico que combinaba la cosmovisión indígena mazateca con estampas y figuras católicas (santos y vírgenes), acompañadas de veladoras encendidas. |
| **Rituales y altar («veladas»)** | **Cacao y tabaco** | Elementos tradicionales de medicina y ofrenda en la Sierra Mazateca utilizados durante el trance y la limpieza espiritual. |
| **Entorno cotidiano y natural** | **Naturaleza de la Sierra Mazateca** | Montañas, neblina, vegetación silvestre, cafetales y árboles de cacao. |
| **Entorno cotidiano y natural** | **Indumentaria tradicional** | Huipiles bordados a mano característicos de la región mazateca. |

> **Regla editorial:** Esta base cultural nutre la narrativa de marca, la paleta orgánica (café de cafetal, cacao tostado, verde herbal de sierra, pergamino y humo de copal) y los acentos botánicos discretos con respeto histórico, evitando clichés psicodélicos o folclorismos recargados.

---

## 2. Logotipo, Variantes, Área de Respeto y Tamaño Mínimo

El logotipo integra el retrato estilizado de María Sabina en grabado plano de líneas firmes, la marca nominal `MARÍA SABINA` en serif clásica, un divisor botánico discreto y el subtítulo `PANADERÍA` en caja alta con tracking amplio.

### 2.1 Catálogo de Entregables Editables

| Variante / Archivo | Tintas | Fondo de uso | Canal alfa | Aplicación principal |
| --- | --- | --- | --- | --- |
| [`logo-principal.png`](../assets/brand/logo-principal.png) | `#1C1917`, `#6E4E37`, `#2F5238` | Claro (`#F6EFE4` / `#EFE4D4` / `#FFFFFF`) | RGBA real (`2048×2048`) | Web pública, encabezados editoriales y papelería digital |
| [`logo-negativo.png`](../assets/brand/logo-negativo.png) | `#F5EFE6` (crema pergamino) | Oscuro (`#1C1917`) | RGBA real (`2048×2048`) | Pie de página oscuro, portadas nocturnas y empaque oscuro |
| [`logo-monocromo.png`](../assets/brand/logo-monocromo.png) | `#1C1917` (100 % carbón) | Kraft natural, térmico o blanco | RGBA real (`2048×2048`) | Sello de caucho en bolsa kraft y PDF térmico de remisión |
| [`logo-maria-sabina.svg`](../assets/brand/logo-maria-sabina.svg) | `#1C1917`, `#6E4E37`, `#2F5238` | Cualquier superficie clara | Vector nativo (`1000×1000`) | Edición y escalado sin pérdida en Illustrator, Figma y web |
| [`logo-raw.png`](../assets/brand/logo-raw.png) | `#1C1917`, `#6E4E37`, `#2F5238` | `#FFFFFF` sólido | Archivo fuente (`1024×1024`) | Respaldo maestro de generación |

### 2.2 Área de Respeto y Tamaño Mínimo

| Regla | Medida mínima | Criterio técnico |
| --- | --- | --- |
| **Área de respeto digital** | `1x` en los 4 lados | `x` equivale a la altura de la letra `M` de `MARÍA SABINA`. Ningún texto, botón o borde debe invadir este margen. |
| **Área de respeto en empaque** | `0.5x` mínimo | Tolerancia compacta exclusiva para sellos físicos en bolsas kraft o etiquetas de caja. |
| **Tamaño mínimo digital (completo)** | `120 px` de ancho | Garantiza la legibilidad del subtítulo `PANADERÍA` y la separación de las trenzas (`96 px` si se omite el subtítulo). |
| **Favicon e ícono (`16–32 px`)** | `32×32 px` | Usar únicamente el retrato simplificado o un monograma `MS` sobre `#F6EFE4` o `#1C1917`; nunca reducir el lockup completo con texto a `32 px`. |
| **Tamaño mínimo impreso (PDF / etiqueta)** | `30 mm` de ancho | Mantiene limpios los filetes y los contragrafismos en impresoras térmicas o láser. |
| **Tamaño mínimo sello en bolsa kraft** | `45 mm` de ancho | Compensa la porosidad y absorción de tinta del papel kraft sin empastar el trazo. |

---

## 3. Paleta Cromática 60 / 30 / 10

La paleta respeta estrictamente la regla **60 / 30 / 10** para equilibrar legibilidad editorial, calidez artesanal y llamadas a la acción claras sin ruido visual.

| Proporción | Token sugerido | HEX exacto | Nombre | Rol funcional y reglas de contraste |
| --- | --- | --- | --- | --- |
| **60 %** | `--color-bg-parchment` | `#F6EFE4` | Pergamino Harina | Fondo principal de la web pública y del panel privado. |
| **60 %** | `--color-surface-flour` | `#EFE4D4` | Harina Tostada Suave | Superficies elevadas, tarjetas de catálogo (`daily_savory`, `sweet_special`) y bandas alternas. |
| **30 %** | `--color-ink-charcoal` | `#1C1917` | Negro Carbón | Tinta principal de texto, encabezados, trazos del retrato y fondos oscuros de alto contraste. |
| **30 %** | `--color-ink-coffee` | `#6E4E37` | Café Seco Tostado | Subtítulos, etiquetas de línea de producto, acentos del retrato y jerarquía secundaria. |
| **30 %** | `--color-border-sand` | `#8C6A4E` | Café Seco Arena | Filetes editoriales, bordes de tablas, divisores y metadatos (evitar en texto menor a `14 px` sobre `#F6EFE4`). |
| **10 %** | `--color-accent-herbal` | `#2F5238` | Verde Curandera Herbal | Acento botánico, sellos de autenticidad y **botón CTA directo a WhatsApp Business** (texto `#F6EFE4`, contraste AAA ~`7.9:1`). |
| **10 %** | `--color-accent-herbal-hover` | `#4A7253` | Verde Herbal Claro | Estado `:hover` de botones primarios, indicadores de pedido `confirmed` / `delivered` y acentos discretos. |

> [!NOTE]
> La variante negativa del logotipo ([`logo-negativo.png`](../assets/brand/logo-negativo.png)) utiliza crema pergamino `#F5EFE6` para asegurar nitidez óptica sobre fondos `#1C1917`.

---

## 4. Sistema Tipográfico

Diseñado para convivir con la arquitectura **0 KB JS** y el objetivo de Lighthouse móvil `95–100`: fuentes locales autoalojadas (`WOFF2` con `font-display: swap`) y fallbacks del sistema bien calibrados.

| Rol | Familia tipográfica | Pesos | Fallback CSS | Uso exacto |
| --- | --- | --- | --- | --- |
| **Editorial / Display** | `Libre Baskerville` | `400`, `400i`, `700` | `Georgia, 'Times New Roman', serif` | Titulares `H1–H2`, narrativa histórica de marca y citas de obrador. |
| **Catálogo B2B / UI** | `Inter` | `400`, `500`, `600`, `700` | `system-ui, -apple-system, sans-serif` | Descripciones de catálogo, preguntas frecuentes, navegación y tablas operativas (`tabular-nums`). |
| **Datos / Folios** | `JetBrains Mono` | `400`, `500`, `600` | `ui-monospace, SFMono-Regular, monospace` | Folios `REM-YYYYMMDD-NNN`, códigos SKU, conteos de masa (`04:00 AM`) y montos semanales. |

### Escala Tipográfica de Referencia (`DESIGN.md`)

| Nivel | Familia | Tamaño (Desktop / Móvil) | Interlineado | Uso |
| --- | --- | --- | --- | --- |
| `H1` | `Libre Baskerville` | `48 px` / `34 px` | `1.12` | Título principal de portada B2B |
| `H2` | `Libre Baskerville` | `32 px` / `26 px` | `1.20` | Secciones narrativas y líneas de pan (`daily_savory`, `sweet_special`) |
| `H3` | `Inter` (`600`) | `20 px` / `18 px` | `1.30` | Subtítulos de tarjetas, FAQ y módulos de `/panel` |
| `Body` | `Inter` (`400`) | `16 px` / `16 px` | `1.60` | Lectura corrida y descripciones técnicas de producto |
| `Table / Mono` | `JetBrains Mono` (`500`) | `13–14 px` | `1.40` | Columnas de remisión, precios internos y hoja de horneado |

---

## 5. Estilo Fotográfico de Obrador

La fotografía actúa como prueba real de calidad artesanal frente a chefs y compradores B2B en Durango:

- **Iluminación:** luz natural cálida de primera hora (`3200K–4500K`), lateral o rasante, que resalte la textura crujiente de la corteza, la miga abierta de la ciabatta y el brillo moderado del glaseado en los `roles de canela`.
- **Escenario y utilería:** charolas metálicas de obrador, mesas de madera oscura, piedra, lino crudo y manos enharinadas en trabajo real de madrugada.
- **Composición:** encuadres con aire y espacio negativo en tonos pergamino o madera oscura para superponer titulares legibles sin recuadros artificiales.
- **Prohibiciones fotográficas:** cero fotos genéricas de banco de imágenes, cero fondos blancos clínicos de catálogo e-commerce, cero saturación artificial o filtros fríos azulados.

---

## 6. Aplicaciones Reales

| Aplicación | Alineación con `SPEC.md` | Reglas visuales concretas |
| --- | --- | --- |
| **Web pública B2B (`/`)** | Entrega 1 (`0 KB JS`, SEO/AEO/GEO Durango) | Fondo `#F6EFE4`, bloques `#EFE4D4`, `logo-principal.png` o SVG en cabecera, narrativa histórica en `Libre Baskerville`, catálogo curado (`daily_savory` y `sweet_special`) **sin precios ni carrito**, y botón CTA directo a WhatsApp Business en `#2F5238` (**cero formularios `<form>`**). |
| **Panel privado (`panel.mariasabinapanaderia.com`)** | Entrega 2 (2 operadores internos) | Interfaz utilitaria sobre `#F6EFE4` y tablas en `Inter` + `JetBrains Mono` (`tabular-nums`). Estados diferenciados (`draft`, `confirmed`, `baking` con bloqueo `409 Conflict` de cancelación, `in_route`, `delivered`), badges `pending \| partial \| paid` y vista limpia de impresión/PDF para la hoja de horneado `04:00 AM`. |
| **PDF de Nota de Remisión (`REM-YYYYMMDD-NNN`)** | Trazabilidad 100 % de entregas | Encabezado con [`logo-monocromo.png`](../assets/brand/logo-monocromo.png) (`#1C1917`) sobre fondo blanco limpio (cero masas de color para impresión térmica/láser económica), folio destacado en `JetBrains Mono`, desglose de líneas y bloque de pago + firma de recepción. |
| **Sello en bolsa kraft y etiqueta** | Empaque físico diario B2B | Sello de caucho en tinta negra carbón (`#1C1917`) con `logo-monocromo.png` de mínimo `45 mm` directamente sobre papel kraft; etiqueta adhesiva en papel crema `#F6EFE4` con acento `#2F5238`, lote y fecha de horneado. |

---

## 7. Usos Prohibidos

Checklist de validación antes de publicar cualquier pieza gráfica, vista web o impresión:

- [ ] **No deformar ni estirar** las proporciones `1:1` del logotipo ni separar el retrato de su tipografía salvo en favicons (`<= 32 px`).
- [ ] **No aplicar degradados, brillos, biseles ni sombras 3D** sobre el logotipo o sobre los botones e íconos del sistema.
- [ ] **No colocar `logo-principal.png` sobre fondos oscuros** (usar siempre `logo-negativo.png` en `#F5EFE6` sobre `#1C1917`).
- [ ] **No reintroducir recuadros blancos opacos ni halos** al estampar o superponer el logotipo sobre papel kraft, fotografía o superficies `#EFE4D4`.
- [ ] **No introducir colores fuera de la paleta 60/30/10** (prohibidos amarillos saturados, rojos de alerta neón o azules corporativos).
- [ ] **No reemplazar la tipografía oficial** por fuentes manuscritas/script informales ni por tipografías decorativas de exhibición.
- [ ] **No mostrar precios, carrito ni formularios `<form>`** en la web pública `/`; todo contacto comercial público debe desembocar en WhatsApp Business (`#2F5238`).
- [ ] **No reducir el lockup completo por debajo de `120 px`** en pantalla ni de **`30 mm`** en impresión.
