# Galería Fotográfica Oficial — María Sabina Panadería (`brand/resources/`)

Especificación de las **15 piezas fotográficas de estudio** para el sitio web B2B de María Sabina Panadería (Durango, México). Integra dos registros visuales aprobados:

- **Registro atmosférico editorial (Hero y separadores · 16:9):** horno de piedra y leña, brasas de carbón, humo/copal sutil, hierbas de sierra, trigo seco y presencia humana (perfil o manos con mandil carbón `#1C1917` portando sutilmente `brand/logo-negativo.png`).
- **Registro gastronómico de catálogo (11 productos · 4:3):** fotografía de estudio de alta precisión sobre piedra volcánica, pizarra oscura o madera carbonizada; vapor natural, corteza/miga realista e ingredientes/hierbas culinarias. **100% libre de logotipos, texto, marcas de agua o marcos.**

> **Nota de transparencia editorial:** las imágenes generadas mediante IA (Nano Banana) deben referenciarse como **imágenes editoriales conceptuales** hasta ser sustituidas por fotografía documental propia si se desea documentar instalaciones o equipo real.

---

## Inventario y estado

| # | Archivo | Categoría | Formato | Logo permitido | Estado | Dimensiones |
|---|---|---|---|---|---|---|
| 01 | `hero/01-hero-horno-carbon-humo.png` | Hero principal | `16:9` | Sí (sutil en mandil carbón) | **Generada** | `1344×756` |
| 02 | `secciones/01-seccion-manos-masa-mandil.png` | Separador · Proceso | `16:9` | Sí (sutil en mandil carbón) | Pendiente (`HTTP 429`) | — |
| 03 | `secciones/02-seccion-carbon-humo-hierbas.png` | Separador · Esencia | `16:9` | No | **Generada** | `1344×756` |
| 04 | `secciones/03-seccion-mesa-b2b-amanecer.png` | Separador · Despacho B2B | `16:9` | No | **Generada** | `1344×756` |
| 05 | `catalogo/01-croissant.png` | Catálogo · Laminado | `4:3` | No | Pendiente (esperando cuota) | — |
| 06 | `catalogo/02-chapata.png` | Catálogo · Pan salado | `4:3` | No | Pendiente (esperando cuota) | — |
| 07 | `catalogo/03-pan-masa-madre.png` | Catálogo · Masa madre | `4:3` | No | Pendiente (esperando cuota) | — |
| 08 | `catalogo/04-baguette.png` | Catálogo · Pan salado | `4:3` | No | Pendiente (esperando cuota) | — |
| 09 | `catalogo/05-conchas.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 10 | `catalogo/06-orejas.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 11 | `catalogo/07-pan-de-muerto.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 12 | `catalogo/08-roles-de-canela.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 13 | `catalogo/09-besos-de-nuez.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 14 | `catalogo/10-cochinitos.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |
| 15 | `catalogo/11-hojaldres.png` | Catálogo · Pan dulce | `4:3` | No | Pendiente (esperando cuota) | — |

> **Estado de cuota (20 dic 2026, ~17:01 CST):** `01-hero-horno-carbon-humo.png`, `02-seccion-carbon-humo-hierbas.png` y `03-seccion-mesa-b2b-amanecer.png` quedaron generadas y verificadas (`3 / 15`). Las `12` restantes quedaron en espera porque Nano Banana devolvió `HTTP 429 / RESOURCE_EXHAUSTED` (ventana de reinicio reportada: `3h52m8s`, hacia las `20:54 CST`).

---

## Dirección común de arte y color

- **Paleta implícita:** sombras profundas carbón (`#1C1917`), luces de harina/pergamino (`#F5EFE6`), maderas y cortezas tostadas (`#6E4E37`), toques vegetales sobrios (`#2F5238`).
- **Iluminación:** luz lateral rasante natural o resplandor cálido contenido de brasas de horno (sin virado naranja saturado ni estética artificial).
- **Óptica:** `35 mm` para hero y escenas amplias; `50 mm` macro/tres cuartos para producto de catálogo; grano fino cinematográfico; profundidad de campo editorial.
- **Restricciones:** cero texto superpuesto en el archivo maestro, cero marcas en el catálogo de 11 panes, cero clichés psicodélicos o disfraces folclóricos.

---

## Prompts reproducibles (Nano Banana)

### Hero (`hero/01-hero-horno-carbon-humo.png` · `16:9`)
- **Referencia:** `brand/logo-negativo.png` (aplicado sutilmente en el mandil carbón).
- **Alt text sugerido:** *Panadero retirando pan de masa madre de un horno de piedra con brasas de carbón, humo sutil y hierbas secas (imagen editorial conceptual).*
- **Prompt:** Photorealistic 16:9 editorial culinary photograph (35mm lens, shallow depth of field, fine film grain) inside a contemporary Mexican artisanal bakery at pre-dawn. Right two-thirds: an authentic arched stone wood-fired hearth oven glowing softly with natural charcoal embers inside; an artisan baker seen from a calm side/three-quarter angle (wearing a heavy washed charcoal `#1C1917` canvas apron with the subtle warm parchment `#F5EFE6` María Sabina linocut cameo logo printed softly on the chest) pulls a blistered country sourdough boule out on a seasoned wooden peel. Delicate wisps of real woodsmoke, rising oven steam, and a faint veil of suspended white flour float in crisp cool morning side light; dried wheat ears, fresh rosemary, and charred wood rest gently in the foreground dark volcanic stone. Left third: deep, serene dark charcoal `#1C1917` shadow space intentionally left calm for website headline typography. Zero artificial orange cast, zero floating text, zero logos outside the apron, zero psychedelic elements.

### Separadores de sección (`secciones/` · `16:9`)

#### `01-seccion-manos-masa-mandil.png`
- **Referencia:** `brand/logo-negativo.png`.
- **Alt text:** *Manos de panadero formando y greñando masa madre sobre mesa de madera enharinada (imagen editorial conceptual).*
- **Prompt:** Photorealistic 16:9 editorial photograph (35mm, natural cool side daylight, fine film grain). Artisan baker's flour-dusted hands scoring a proofed sourdough boule with a wooden lame on a weathered dark oak workbench; subtle upper torso visible wearing a heavy washed charcoal `#1C1917` canvas apron displaying the subtle `#F5EFE6` María Sabina negative cameo logo. Fine veil of flour suspended in midair, fresh rosemary and thyme sprigs, dried wheat stalks, and faint natural woodsmoke curling in the dark charcoal background. Calm composition with breathable shadow area on the right. No text, no watermark.

#### `02-seccion-carbon-humo-hierbas.png`
- **Alt text:** *Composición editorial de carbón vegetal, humo sutil de copal, canela, anís estrella y espigas de trigo sobre piedra oscura (imagen editorial conceptual).*
- **Prompt:** Photorealistic 16:9 luxury editorial still-life photograph (50mm, dramatic directional daylight, fine film grain) inspired by Mexican herbalist heritage and artisanal baking. Arranged asymmetrically on honed dark volcanic stone `#1C1917`: matte black charred charcoal wood pieces, a delicate curling ribbon of natural pale smoke/copal rising softly against dark shadow, whole Ceylon cinnamon quills, star anise, dried golden wheat ears, fresh rosemary and Sierra medicinal herbs, and a gentle dusting of raw white flour. Generous clean charcoal negative space on the left for an editorial pull-quote. Strictly zero logos, zero text, zero psychedelic clichés, zero neon.

#### `03-seccion-mesa-b2b-amanecer.png`
- **Alt text:** *Racks de enfriado con pan salado y dulce mexicano recién horneado al amanecer (imagen editorial conceptual).*
- **Prompt:** Photorealistic 16:9 editorial photograph (35mm, cool pre-dawn side window light, fine film grain) inside an upscale artisanal Mexican B2B bakery at dispatch hour. Dark matte iron cooling racks lined with freshly baked rustic sourdough boules, slender baguettes, artisanal vanilla/cacao conchas, and spiraled cinnamon rolls; warm delicate steam rising into deep charcoal `#1C1917` shadows while the dark mouth of a stone oven glows faintly out of focus in the far background. Honest craft textures, wood, linen, and parchment. Zero logos, zero text, zero orange tint.

### Catálogo de productos (`catalogo/` · `4:3`, 100% limpio sin logos ni texto)

1. **`01-croissant.png`** — Golden-amber laminated artisan croissants (one cleanly halved exposing airy honeycomb interior) on dark honed slate `#1C1917`, subtle flour dusting, delicate dried wheat stalk, and a faint wisp of warm oven steam rising into smoky charcoal background. 50mm editorial three-quarter shot.
2. **`02-chapata.png`** — Two rustic flour-dusted ciabatta loaves (one sliced open showing dramatic irregular alveoli) on dark volcanic stone and raw unbleached linen, a fresh rosemary sprig, delicate rising steam and soft hearth smoke in the dark background. 50mm three-quarter shot.
3. **`03-pan-masa-madre.png`** — Deeply caramelized blistered country sourdough boule with dramatic *greña* and one cut slice showing glossy open crumb on a charred oak board beside golden wheat ears, subtle charcoal ember dust and gentle curling steam/smoke against `#1C1917`. 50mm shot.
4. **`04-baguette.png`** — Three slender crisp French-style artisan baguettes with sharp amber scored ears resting diagonally on a matte dark iron sheet with parchment linen, faint flour veil, dried wheat stalk and soft smoky charcoal backdrop. 50mm shot.
5. **`05-conchas.png`** — Four artisanal Mexican conchas (two warm vanilla ivory, two deep Oaxacan cacao) with crisp crackled sugar shells arranged on dark volcanic stone, accompanied by a whole cinnamon stick, raw cacao nibs, fine sugar dust, and a delicate curl of warm oven steam into dark charcoal shadow. 50mm shot.
6. **`06-orejas.png`** — Artisanal Mexican caramelized puff-pastry *orejas* (palmiers) arranged cleanly showing crisp flaky edges and toasted golden-brown sugar crystals on dark honed slate beside cinnamon bark and faint wisps of smoke against `#1C1917`. 50mm shot.
7. **`07-pan-de-muerto.png`** — Artisanal Mexican *pan de muerto* dusted delicately with fine sugar (one smaller sesame-crusted loaf softly behind) on dark volcanic stone, subtle dried orange blossom (*azahar*) accents and a faint ribbon of warm aromatic smoke rising into deep charcoal shadow. 50mm shot.
8. **`08-roles-de-canela.png`** — Worn matte dark baker's tray of spiraled artisanal cinnamon rolls with delicate translucent glaze (never thick plastic icing), Ceylon cinnamon quills, star anise, and gentle warm steam rising into `#1C1917` charcoal shadows. 50mm oblique shot.
9. **`09-besos-de-nuez.png`** — Authentic northern Mexican / Durango *besos de nuez* (buttery pecan shortbread rounds delicately dusted in powdered sugar) arranged neatly on dark volcanic stone alongside cracked roasted Mexican pecans, subtle flour/sugar veil and moody smoky charcoal backdrop. 50mm shot.
10. **`10-cochinitos.png`** — Authentic Mexican *cochinitos* (rich mahogany piloncillo and cinnamon spiced gingerbread pig pastries) on dark slate and charred wood beside a rough cone of dark piloncillo, whole star anise, cinnamon stick, and delicate curling warm smoke against `#1C1917`. 50mm shot.
11. **`11-hojaldres.png`** — Curated editorial assortment of artisanal Mexican flaky *hojaldres* (caramelized golden turnovers, braided puff pastries, and laminated squares showing crisp layers) on a worn matte dark baking sheet with subtle cinnamon/herb accents and soft smoky charcoal depth. 50mm shot.
