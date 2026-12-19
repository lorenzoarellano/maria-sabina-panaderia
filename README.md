<p align="center">
  <img src="assets/brand/logo-principal.png" alt="María Sabina Panadería" width="220" />
</p>

<h1 align="center">María Sabina Panadería</h1>

<p align="center">
  <strong>Proyecto real de la serie <em>Arquitectura de Software con IA</em></strong><br />
  Monolito modular B2B (Dark Bakery en Durango, México) construido con criterio de ingeniería antes de tirar una sola línea de código.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro_SSR-0_KB_JS_P%C3%BAblico-17BEBB?style=for-the-badge" alt="Astro SSR 0 KB JS" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/PostgreSQL-ACID-336791?style=for-the-badge" alt="PostgreSQL ACID" />
  <img src="https://img.shields.io/badge/Tests-4%2F4_Passing-2F5238?style=for-the-badge" alt="Tests 4/4 Passing" />
  <img src="https://img.shields.io/badge/Estado-Episodio_2-E8642C?style=for-the-badge" alt="Estado Episodio 2" />
</p>

---

## Recursos del Episodio 2 (Descarga directa)

Todo lo que se construyó antes de programar ya está versionado en este repositorio para que puedas estudiarlo, adaptarlo o reutilizarlo en tus propios proyectos:

| Recurso | Qué contiene |
| --- | --- |
| [`docs/SPEC.md`](docs/SPEC.md) | Engineering Design Doc maestro: dolores reales, metas medibles, `Non-Goals`, casos borde (`unhappy paths`), Entrega 1 y Entrega 2. |
| [`docs/IDENTIDAD-VISUAL.md`](docs/IDENTIDAD-VISUAL.md) | Manual de identidad visual: variantes de logotipo, paleta `60/30/10` en HEX exactos, tipografías, fotografía y usos prohibidos. |
| [`docs/PROMPTS-EP2.md`](docs/PROMPTS-EP2.md) | Los **4 prompts exactos** usados en el Episodio 2 con Antigravity (`agy`) y Nano Banana, más el flujo comercial de consultora. |
| [`assets/brand/`](assets/brand/) | Logotipo principal (`PNG RGBA` sin fondo), variante negativa, versión monocroma para sellos y vector **`logo-maria-sabina.svg`** editable en Illustrator, Photoshop o Figma. |

<p align="center">
  <img src="docs/brand-board-maria-sabina.png" alt="Lámina resumen del Manual de Identidad Visual de María Sabina Panadería" width="100%" />
</p>

---

## Hoja de ruta de la serie

| Episodio | Enfoque | Estado |
| --- | --- | --- |
| **Ep. 1** | Mapa de 3 niveles de arquitectura, monolito modular y estructura base del repositorio. | ✅ Completado |
| **Ep. 2** | Flujo de consultora, 6 pilares senior, `SPEC.md`, logotipo SVG e identidad visual desde terminal. | ✅ [Ver en YouTube](https://youtu.be/_Z79tODvUZA) |
| **Ep. 3** | UX/UI, selección de secciones para **SEO, AEO, LLMO y GEO** (`0 KB JS`) y mockups con Gentle Design. | 🔜 Próximamente |
| **Ep. 4** | Inicialización con **Gentle Shell + Engram**, arquitectura limpia y plan de desarrollo ejecutable. | 🔜 Próximamente |

---

## Arquitectura en una mirada

Un único **monolito modular** (`Astro SSR` + `TypeScript` estricto + `PostgreSQL`) con un techo de infraestructura menor a **`20 USD/mes`**, separado en dos entregas claras:

| Entrega | Superficie | Objetivo principal |
| --- | --- | --- |
| **Entrega 1** | Web pública (`/`) | HTML semántico (`0 KB JS`), posicionamiento local **SEO / AEO / LLMO / GEO** en Durango, catálogo curado y conversión directa a WhatsApp Business. |
| **Entrega 2** | Panel privado (`/panel` / subdominio) | Captura de pedidos para 2 operadores, corte diario **`18:00`**, hoja de horneado consolidada para las `04:00 AM` (exportable offline), remisiones foliadas **`REM-YYYYMMDD-NNN`**, pagos (`pending \| partial \| paid`) y margen neto semanal. |

### `Non-Goals` explícitos (fuera de la Fase 1)

| Excluido en Fase 1 | Por qué |
| --- | --- |
| Carrito / pedidos en la web pública | Los chefs siguen pidiendo en 30 segundos por WhatsApp Business o llamada. |
| Formularios clásicos `<form>` de contacto | Evita bots y spam; el contacto va directo a WhatsApp Business. |
| Precios públicos o login para restaurantes | Protege acuerdos comerciales por cliente y evita sobreingeniería. |
| Microservicios, Redis, pasarela de pagos o SAT/CFDI | Para `15–80` pedidos/día (margen `10x`) solo añaden costo y complejidad accidental. |

---

## Paleta de identidad (`60 / 30 / 10`)

| Proporción | Color | HEX | Uso |
| --- | --- | --- | --- |
| **60 %** | Pergamino harina | `#F6EFE4` / `#EFE4D4` | Fondos cálidos y limpieza editorial. |
| **30 %** | Carbón y cafés secos | `#1C1917` / `#6E4E37` / `#8C6A4E` | Tipografía, grabados y contraste principal. |
| **10 %** | Verde curandera | `#2F5238` / `#4A7253` | Acentos botánicos, sellos y llamados a WhatsApp. |

---

## Inicio rápido

Los módulos de dominio en `src/modules/` no dependen de Astro ni de SQL, por lo que las reglas de negocio corren de forma determinista sin instalar dependencias externas:

```bash
git clone https://github.com/lorenzoarellano/maria-sabina-panaderia.git
cd maria-sabina-panaderia
npm test
```

### Estructura principal

```text
maria-sabina-panaderia/
├── assets/brand/        # Logotipos PNG (alfa real), negativo, monocromo y SVG vectorizado
├── docs/
│   ├── SPEC.md          # Especificación maestra (6 pilares, Non-Goals, entregas)
│   ├── IDENTIDAD-VISUAL.md
│   ├── PROMPTS-EP2.md   # Los 4 prompts exactos del Episodio 2
│   ├── ENGRAM-SEED.md   # Semilla de memoria arquitectónica
│   └── brand-board-maria-sabina.png
├── src/
│   ├── modules/         # Reglas puras del dominio (corte 18:00, lotes, horneado)
│   ├── infrastructure/  # Adaptadores externos
│   ├── components/
│   └── pages/
└── tests/               # Pruebas deterministas del dominio (node --test)
```

---

## Verificación del estado actual

- [x] `docs/SPEC.md` actualizado con los 6 pilares senior y separación en Entrega 1 / Entrega 2.
- [x] Logotipos exportados con canal alfa real (`PNG`) y vector limpio (`SVG`).
- [x] `docs/IDENTIDAD-VISUAL.md` y lámina resumen listos para aprobación del cliente.
- [x] `npm test` en verde (`4/4` pruebas de dominio).

## Siguiente paso

Revisar [`docs/SPEC.md`](docs/SPEC.md) y [`docs/PROMPTS-EP2.md`](docs/PROMPTS-EP2.md) antes del Episodio 3, donde se diseña la estructura de secciones orientada a **SEO / AEO / LLMO / GEO** y los mockups reales con **Gentle Design**.
