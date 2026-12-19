# Prompts y Marco de Trabajo — Episodio 2

Documentación pública de los 4 prompts exactos ejecutados en la terminal con **Antigravity (`agy`)** y **Nano Banana** durante el Episodio 2 de la serie *Arquitectura de Software con IA* sobre **María Sabina Panadería** ([ver Episodio 2 en YouTube](https://youtu.be/_Z79tODvUZA)).

---

## Flujo comercial previo al código

| Paso | Qué ocurre | Entregable |
| --- | --- | --- |
| **1. Filtro rápido** | Reunión gratuita de 20–30 minutos para entender el problema y validar presupuesto. | Rango orientativo (nunca precio cerrado). |
| **2. Discovery / Planos** | Fase pagada aparte para levantar los 6 pilares, la arquitectura y la marca. | `docs/SPEC.md` e identidad visual propiedad del cliente. |
| **3. Construcción** | Cotización cerrada sobre planos firmados, cobrada por hitos (`30 / 40 / 30`) o sprints. | Propuesta + hoja de alcance (PyME) o NDA + Contrato Marco con anexos (empresa). |

## Los 6 pilares del Analista Senior

1. **Problema real vs solución disfrazada:** identificar dónde se pierde dinero hoy antes de aceptar peticiones genéricas de pantallas.
2. **Metas medibles y `Non-Goals` explícitos:** definir qué queda fuera de la Fase 1 para evitar alcance descontrolado.
3. **Actores y casos borde (`unhappy paths`):** bloqueo de cancelaciones en `baking`, override auditado tras corte `18:00`, pagos parciales.
4. **Volumen real y fuente única de verdad:** `15–80` pedidos/día (margen `10x`) en un monolito modular, con precios calculados únicamente en servidor.
5. **Integraciones y fallos operativos:** WhatsApp Business, remisiones PDF y respaldo offline para operar a las `04:00 AM` si falla internet en cocina.
6. **Seguridad, respaldos y techo de costo:** backups diarios automáticos de PostgreSQL e infraestructura por debajo de `20 USD/mes`.

---

## Prompts exactos del Episodio 2

### Prompt 1 — Engineering Design Doc (`docs/SPEC.md`)

```text
Actúa como un Analista de Sistemas y Producto Senior. Toma esta entrevista real de "María Sabina Panadería" (Dark Bakery B2B en Durango, México) y actualiza `docs/SPEC.md` (especificación maestra escrita antes de programar) con estructura de Engineering Design Doc sin sobreingeniería:
1. Contexto y dolor real: pedidos dispersos por WhatsApp/llamada, consolidado manual de masa a las 4:00 AM, cancelaciones tardías con horno encendido, sin remisiones foliadas ni control real de margen.
2. Goals medibles (30-60 días): web pública con Lighthouse móvil 95-100 y captura directa a WhatsApp; en operación interna, 0 errores manuales de masa en madrugada, 100 % entregas con remisión `REM-YYYYMMDD-NNN` y visibilidad semanal de margen neto.
3. Non-Goals explícitos (FUERA de Fase 1): login para restaurantes, carrito de pedidos en web, formularios HTML clásicos de contacto (cero spam -> botón directo a WhatsApp Business), precios públicos en landing, pasarela de pagos, facturación SAT/CFDI, microservicios o Redis.
4. Alcance por entregas y Edge Cases (unhappy paths):
   - Entrega 1 — Página Web Pública (`0 KB JS`, se diseña primero): narrativa editorial histórica de marca, catálogo curado (`daily_savory` y `sweet_special`) sin precios ni carrito, posicionamiento SEO/AEO/GEO local en Durango y contacto directo por WhatsApp Business sin formularios `<form>`.
   - Entrega 2 — Panel Privado (`panel.mariasabinapanaderia.com`) para 2 operadores internos: corte diario 18:00 (después pasa al ciclo siguiente salvo override auditado del dueño); máquina de estados que bloquea cancelación (`409 Conflict`) al pasar a `baking`; pagos `pending | partial | paid`; fallo de internet en cocina a las 4:00 AM cubierto exportando la hoja consolidada impresa/PDF la noche anterior.
5. Escala real, seguridad, backups y costo: 15-80 pedidos/día (margen 10x) en un monolito modular Astro SSR + TypeScript estricto + PostgreSQL, verdad de precios 100 % en servidor, backups diarios automáticos y techo mensual menor a $20 USD.
```

### Prompt 2 — Logotipo en grabado editorial con Nano Banana

```text
Usa Nano Banana para diseñar el logotipo profesional de "María Sabina Panadería" basado en la entrevista real con la dueña, aplicando restricciones estrictas de diseño gráfico (NO ilustración hiperrealista ni fotografía):
- Motivo central: rostro estilizado de perfil o tres cuartos de María Sabina en estilo grabado editorial histórico mexicano (estética colonial tardía de finales del Porfiriato, Revolución Mexicana y siglo XX en Huautla de Jiménez, Oaxaca), con líneas firmes y limpias.
- Tipografía integrada abajo o a un costado: "MARÍA SABINA" en serif clásica editorial con carácter y "PANADERÍA" en subtítulo limpio de tracking amplio.
- Paleta estricta MÁXIMO 3 tintas sólidas planas: negro carbón (#1C1917) para trazo principal, café seco tostado (#6E4E37) para calidez artesanal y verde herbal de curandera (#2F5238) como acento botánico discreto (hoja/detalle), todo sobre fondo 100 % BLANCO PURO (#FFFFFF) completamente liso y uniforme.
- PROHIBIDO: degradados suaves, texturas de lienzo/papel, sombras 3D, marcos recargados o líneas microscópicas que se rompan al reducir a 32×32 px.
- Guarda el resultado limpio en `assets/brand/logo-raw.png`.
```

### Prompt 3 — Entregables transparentes (`PNG RGBA`) y vector (`SVG`)

```text
Toma `assets/brand/logo-raw.png` y genera los entregables editables en `assets/brand/` listos para web y programas de Adobe:
1. Remueve el fondo blanco de forma limpia (canal alfa real sin halos blancos) y exporta `assets/brand/logo-principal.png` en alta resolución.
2. Crea la variante negativa para fondos oscuros (`assets/brand/logo-negativo.png`) en crema pergamino con fondo transparente.
3. Crea la versión 100 % monocroma en negro carbón transparente (`assets/brand/logo-monocromo.png`) para sellos sobre bolsas kraft y encabezados de PDF térmicos.
4. Genera o vectoriza una versión SVG limpia (`assets/brand/logo-maria-sabina.svg`) con paths ordenados para abrirla y escalarla sin pérdida en Adobe Illustrator, Photoshop o Figma.
5. Verifica que la transparencia sea canal alfa real (no cuadrícula dibujada) y dime las rutas exactas generadas.
```

### Prompt 4 — Manual de Identidad Visual completo y Brand Board

```text
Usando `docs/SPEC.md`, el brief histórico de María Sabina (Porfiriato/Revolución/Huautla de Jiménez, paleta carbón, cafés secos y verde curandera) y el logotipo en `assets/brand/`:
1. Crea `docs/IDENTIDAD-VISUAL.md` con:
   - Logotipo y variantes (principal, negativa, monocroma), área de respeto y tamaño mínimo.
   - Paleta 60/30/10 en HEX exactos: 60 % pergamino harina (`#F6EFE4` / `#EFE4D4`), 30 % carbón (`#1C1917`) y cafés secos (`#6E4E37` / `#8C6A4E`), 10 % verde curandera herbal (`#2F5238` / `#4A7253`) para acentos, sellos y llamadas a WhatsApp Business.
   - Pareja tipográfica editorial + legible para catálogo B2B y tablas de remisiones.
   - Estilo fotográfico de obrador con luz natural cálida, aplicaciones reales (Web pública sin formularios, subdominio panel privado, PDF de remisión `REM-YYYYMMDD-NNN` y sello en bolsa kraft) y lista de usos prohibidos.
2. Invoca a **Nano Banana** para generar una lámina resumen del Manual (`docs/brand-board-maria-sabina.png`, 16:9) mostrando logotipo, variantes, muestras de paleta con sus HEX, tipografía y vista previa en bolsa kraft y etiqueta.
```

---

## Siguiente paso

En el Episodio 3 se utilizan `docs/SPEC.md`, `docs/IDENTIDAD-VISUAL.md` y estos entregables gráficos para definir la arquitectura UX/UI enfocada en posicionamiento (**SEO, AEO, LLMO y GEO**) y generar los mockups reales con **Gentle Design**.
