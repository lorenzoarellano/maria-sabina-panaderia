# Entrega 1 · Del catálogo al contacto B2B en Durango

La portada `/` ayuda a chefs y distribuidores a decidir si el obrador encaja en su operación y a iniciar una conversación por WhatsApp Business. El clic abre una consulta; no confirma un pedido. Rigen la [especificación de producto](SPEC.md) y la [identidad visual](IDENTIDAD-VISUAL.md).

**Presupuesto común a las seis secciones:** HTML servido por Astro y CSS, `0 KB JS` ejecutable; medir la página completa en móvil: `LCP < 1.8s`, `CLS < 0.05`, Lighthouse 95–100. Las referencias de patrón orientan la composición; no se importan widgets. Usar Libre Baskerville para titulares e Inter para lectura, con WOFF2 locales, `font-display: swap` y sustitutas de métricas próximas.

## 1. Hero B2B Durango

- **Conversión y objeción:** que quien busca proveedor reconozca de inmediato el servicio y pueda consultar sin recorrer el catálogo. Responde «¿abastecen a negocios como el mío en Durango?».
- **Señal SEO/GEO:** único H1: «Pan artesanal para restaurantes y distribuidores en Durango». Nombrar a María Sabina Panadería en texto visible. Título de página: «Panadería artesanal B2B en Durango | María Sabina Panadería». Descripción: «Conoce nuestras líneas de pan salado y dulce, el corte de pedidos y cómo consultar disponibilidad por WhatsApp Business».
- **Patrón UX y rendimiento:** portada editorial (land-book.com), sobre pergamino `#F6EFE4`; titular y enlace «Consultar por WhatsApp Business» antes de la foto. Una fotografía real del obrador con dimensiones explícitas y tamaños adaptativos; no diferir la imagen principal ni usar carrusel.

## 2. Catálogo curado

- **Conversión y objeción:** facilitar que la consulta mencione una pieza concreta. Responde «¿tienen pan para mi carta y también producto dulce?».
- **Señal SEO/LLMO:** bajo un H2, dos H3 con nombres legibles: «Pan salado de diario» (`daily_savory`: brioche, baguette, ciabatta y pan de mesa) y «Especialidades dulces» (`sweet_special`: roles de canela y charolas de temporada). Indicar que ambas líneas pueden combinarse. Describir el uso culinario y la presentación confirmada, no disponibilidad en tiempo real.
- **Patrón UX y rendimiento:** fichas de lectura (component.gallery), no de compra: nombre, fotografía y descripción. Cuadrícula CSS que pasa a una columna en móvil; imágenes secundarias con carga diferida y espacio reservado. Sin precios, selectores de cantidad ni carrito.

## 3. Cómo operamos

- **Conversión y objeción:** permitir al chef planear su pedido. Responde «¿cuándo debo confirmarlo y cómo compruebo la entrega?».
- **Señal AEO:** lista ordenada en hora local de Durango: **1. Confirmación:** hasta las 18:00 inclusive entra en el horneado de mañana; después del corte pasa normalmente al ciclo posterior. **2. Horneado:** comienza a las 4:00 AM, no es una hora prometida de reparto. **3. Entrega:** el cliente recibe una nota de remisión foliada `REM-YYYYMMDD-NNN`, por ejemplo `REM-20261202-001`.
- **Patrón UX y rendimiento:** secuencia vertical numerada (hyperui.dev); texto HTML en orden de lectura, folio en JetBrains Mono con sustituta monoespaciada. Sin animaciones ni diagramas descargables.

## 4. Historia breve de marca

- **Conversión y objeción:** dar al comprador una razón para recordar el nombre sin interrumpir la decisión comercial. Responde «¿qué relación tiene la marca con el lugar donde se hace el pan?».
- **Señal GEO/LLMO:** distinguir referente cultural de sede operativa: «El nombre recuerda a María Sabina y a Huautla de Jiménez, en la Sierra Mazateca de Oaxaca. Nuestro obrador está en Durango, donde horneamos para restaurantes y distribuidores». No presentar Huautla como sucursal ni insinuar parentesco.
- **Patrón UX y rendimiento:** breve columna editorial (land-book.com), texto sobre pergamino y filete café; sin vídeo, fondos en movimiento, clichés psicodélicos ni ornamento ritual.

## 5. FAQ B2B

- **Conversión y objeción:** despejar dudas sobre surtido y plazos antes del contacto. **Señal AEO/LLMO:** preguntas completas y respuestas autocontenidas, idénticas a las del contrato `FAQPage` inferior.
- **Patrón UX y rendimiento:** divulgación progresiva (component.gallery). Bajo un H2, renderizar en servidor un `<details>` por pregunta, con `<summary>` como primer hijo y la respuesta en un párrafo. Conservar marcador, foco visible y operación por teclado nativos; nada se descarga al abrir.
- **¿Puedo combinar pan salado y dulce en un pedido?** Sí. Puedes combinar pan salado de diario y especialidades dulces en el mismo pedido.
- **¿A qué hora cierra la confirmación para mañana?** Confirma a más tardar a las 18:00, hora de Durango, para el horneado de mañana a las 4:00 AM.

## 6. Contacto directo a WhatsApp Business

- **Conversión y objeción:** abrir la conversación comercial sin cuenta ni captura previa. Responde «¿con quién consulto disponibilidad para mi negocio?».
- **Señal SEO/GEO:** asociar en texto «María Sabina Panadería · Durango, México» con el único canal público de consulta. No inventar domicilio, teléfono ni horarios de mostrador.
- **Patrón UX y rendimiento:** cierre con un solo enlace destacado (hyperui.dev), fondo `#1C1917` y [logo-negativo.png](../assets/brand/logo-negativo.png) cuadrado con espacio reservado, mínimo 120 px y margen de una M. Botón verde `#2F5238`, texto `#F6EFE4` y foco visible. Aquí y en el hero, usar un `<a>` a `https://wa.me/{numero}?text={mensaje}`: sustituir en servidor por el número Business verificado en formato internacional solo con dígitos y codificar «Hola, quiero consultar disponibilidad de pan para mi negocio en Durango». Cero `<form>`, SDK, chat incrustado o redirección por script.

**Contrato técnico (no es una sección pública).** Insertar este grafo en el HTML como `<script type="application/ld+json">`: son datos, no código ejecutable. `Bakery` especializa `LocalBusiness`; `areaServed` indica cobertura, no domicilio. Generar `mainEntity` y el HTML de la FAQ a partir de los mismos pares visibles. No incluir precios ni ofertas en los metadatos.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "Bakery", "@id": "#obrador", "name": "María Sabina Panadería", "areaServed": {"@type": "City", "name": "Durango, México"}},
    {"@type": "FAQPage", "@id": "#faq", "about": {"@id": "#obrador"}, "mainEntity": [
      {"@type": "Question", "name": "¿Puedo combinar pan salado y dulce en un pedido?", "acceptedAnswer": {"@type": "Answer", "text": "Sí. Puedes combinar pan salado de diario y especialidades dulces en el mismo pedido."}},
      {"@type": "Question", "name": "¿A qué hora cierra la confirmación para mañana?", "acceptedAnswer": {"@type": "Answer", "text": "Confirma a más tardar a las 18:00, hora de Durango, para el horneado de mañana a las 4:00 AM."}}
    ]}
  ]
}
```

**Fuera de diseño (SPEC §2.2, no es una sección pública):** sin precios públicos ni tarifas negociadas; sin carrito, checkout ni pasarelas de pago; sin login de restaurantes o distribuidores; sin `<form>` de contacto ni CAPTCHA. Tampoco se diseña timbrado SAT/CFDI. La operación privada pertenece a la Entrega 2; esta portada no incorpora microservicios, Redis ni Kubernetes.
