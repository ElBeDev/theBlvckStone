# Diseño v4 del sitio público: "Sala de control"

Documento de trabajo del rediseño iniciado el 2026-12-11. Sustituye a `docs/DISENO_V3.md` como referencia visual del sitio público; v3 se conserva como historial. Registra de dónde sale la dirección, qué se conserva, qué cambia, el sistema visual, los componentes, el contenido extendido por página, las imágenes (fuente y licencia), el plan de trabajo y lo que queda abierto.

---

## 1. Origen y objetivo

**Pedido del cliente (2026-12-11):** llevar el sitio al lenguaje de la referencia `https://cryox.be/en` respetando la información y los colores de The Blvck Stone, con libertad para cambiar un par de cosas, extender los temas y buscar imágenes nuevas.

**Qué tomamos de la referencia (estructura y ritmo, no contenido):**

| Patrón de la referencia | Cómo se traduce aquí |
|---|---|
| Intro: tira de fotos pequeñas que se abre a pantalla completa al hacer scroll | Descartado el 2026-12-11 (al cliente le pareció raro, fotos chicas). Sustituido por `HeroSlides`: hero a pantalla completa desde el inicio, cuatro fotos que se alternan con acercamiento lento y barra de progreso con el tema de cada foto |
| Titular enorme, condensado, en mayúsculas, centrado sobre la foto, con una micro-etiqueta mono encima y un solo botón | Hero con Archivo condensada 800, etiqueta mono con flecha en turquesa, botón ámbar |
| Manifiesto fijo (pinned): la frase se revela línea por línea mientras se hace scroll, con barra de progreso | `Manifesto`: la frase de posicionamiento ("un instalador vende equipo, un banco vende crédito…") |
| Bloque foto + chips sobre la foto + texto y botón | `SplitFeature`: "Una sola propuesta" con los seis compromisos como chips |
| Carrusel horizontal de tarjetas con icono (problemas que resuelve) | `PainRail`: lo que encontramos en el recibo de CFE y en la planta |
| Sección a sangre con foto, titular y tres pilares con pestañas que rotan solas | `PillarTabs`: Ingeniería, Suministro, Financiamiento |
| Proceso en pasos con foto fija que cambia por paso | `StickySteps`: Diagnóstico, Propuesta, Permisos e instalación, Operación |
| Acordeón de sectores con icono | `Accordion`: sectores (Soluciones) y preguntas frecuentes (cada línea) |
| Banda de cierre "¿No sabes si…?" | `CtaBand`: "¿No sabes si tu recibo califica?" |
| Bloque "quiénes somos" con viñetas mono con flecha | `AboutSplit` con los cuatro compromisos firmados |
| Pie con navegación gigante al centro, teléfono y correo a los lados, marca enorme de fondo | `Footer` con el logo de dos triángulos en contorno, enorme y tenue |

**Qué NO tomamos:** textos, logotipo, fotografías, el naranja de la referencia, la tipografía de la referencia (Alumni Sans / Creato Display) ni su contenido. El sitio sigue hablando en nombre propio y con sus propios datos.

---

## 2. Lo que se conserva (no negociable)

- **Paleta de 11 colores intocable** (PRODUCT.md). No se agregan colores. Ver §4.
- **Toda la información actual**: cinco líneas, 29 servicios del catálogo en Postgres, cifras de las corridas, compromisos, equipo, contactos, legales.
- **Un solo tema oscuro** en todo el sitio (decisión del cliente del 2026-10-21: el cambio claro/oscuro molestaba). La referencia alterna a secciones claras; aquí la alternancia se hace entre Negro base, Carbón y Petróleo, nunca a claro.
- **Prueba antes que promesa**: nada inventado. Casos de éxito, testimonios, logos de clientes y video siguen pendientes y se marcan como tal.
- **Sin marcas de proveedores** ni de terceros en textos o fotos (las fotos nuevas se revisaron una por una; ver §7).
- **Sin em-dashes ni en-dashes** en texto visible.
- Bilingüe ES/EN con `next-intl`, mini-CMS en `/admin` sin cambios.

## 3. Lo que cambia respecto a v3 ("un par de cosas")

| v3 "Patio de noche" | v4 "Sala de control" | Motivo |
|---|---|---|
| Unbounded 900, ancha | **Archivo condensada** (eje `wdth` 62) a 800, mayúsculas | Es la familia de la marca (Archivo sustituye a Helvetica Now); condensada da el titular industrial de la referencia sin agregar otra fuente de display |
| Prohibidas las etiquetas pequeñas | **Micro-etiqueta mono** (JetBrains Mono, 12 a 13 px, mayúsculas, tracking amplio) con flecha turquesa, solo encima de titulares de sección y en especificaciones | Firma de la referencia; aquí aporta lectura técnica (datos, unidades) |
| Nada encerrado | **Filetes finos** (1 px, marfil al 12%) en tarjetas de problemas, chips, acordeones y divisores de sección | Estructura de la referencia; sin radios ni sombras |
| Una sola animación (la cola) | **Movimiento por scroll**: intro que se abre, manifiesto que se revela, foto fija que cambia por paso, carrusel horizontal, pestañas con progreso | Es el carácter de la referencia. Todo respeta `prefers-reduced-motion` |
| Fondo petróleo con viñeta | **Negro base** como fondo; **Carbón** para paneles insertos; **Petróleo** como lavado de fotos y bloques de cierre | Más contraste para la tipografía condensada; las fotos siguen lavadas en petróleo |
| Turquesa solo en el logo | **Turquesa como acento técnico**: flecha de la etiqueta mono, barras de progreso, subrayado de pestaña activa, viñetas | Usa la paleta, deja el ámbar libre para la acción |

Se mantienen de v3: el ámbar como única señal de acción, cero radios, cero sombras, fotos desaturadas y lavadas en petróleo, el ajuste de titulares para que la palabra más larga quepa entera (`fit`), interlineado de display con aire suficiente para los acentos.

---

## 4. Sistema visual

### Color

| Rol | Valor | Uso |
|---|---|---|
| Fondo | Negro oficial #1A1B1B | Todas las páginas |
| Panel | Petróleo oficial #052E33 | Paneles insertos (contacto), tarjetas de problema al pasar el cursor |
| Lavado | Petróleo oficial #052E33 | Capa `mix-blend-mode: color` sobre cada foto; degradado de las fotos al fondo |
| Tinta | Marfil #F5F8F7 a 100 / 74 / 50 / 30% | Todo el texto (los cuatro pasos de profundidad de v3 siguen) |
| Señal | Ámbar #FFB43D | Botón de acción, selección, cursor, foco. Una acción principal por vista |
| Acento técnico | Turquesa oficial #2FB5AF | Flecha de etiqueta mono, barras de progreso, pestaña activa, viñetas, icono del acordeón abierto |
| Marca | Logo oficial: turquesa #2FB5AF + marfil sobre oscuro; teal #0B7176, #333333 y negro #1A1B1B sobre claro | Logo |
| Filete | Marfil al 12% | Bordes de 1 px |
| Error | Coral #FF6A4B | Solo errores de formulario |

Los valores son los del archivo oficial `Paleta de Colores.ai` (aplicados el 2026-12-11). Menta sigue definida y sin uso.

### Tipografía

| Voz | Familia | Peso / ancho | Uso |
|---|---|---|---|
| Display | Archivo, `wdth` 62 | 800, mayúsculas, interlineado 0.95 a 1.0, tracking -0.01em | Hero, manifiesto, titulares de sección, navegación gigante del pie |
| Título | Archivo, `wdth` 75 | 800, mayúsculas | Tarjetas, pasos, acordeón, nombres |
| Cuerpo | Archivo, `wdth` 100 | 400 | Párrafos (18 px), 44 a 60 ch |
| Mono | JetBrains Mono | 500, mayúsculas, tracking 0.12em, 12 a 13 px | Etiquetas de sección, chips, especificaciones, fuentes de cálculo |

Escala del display (tope por ancho; `fit` lo baja si la palabra más larga no cabe): 390 px 3rem, 640 px 4.5rem, 768 px 5.5rem, 1024 px 7rem, 1280 px 8.5rem (hero hasta 9rem). Mayúsculas condensadas a 0.5em por letra aprox.

### Forma

- Cero radios, cero sombras, sin glass.
- Filete de 1 px marfil 12% para tarjetas, chips, acordeones y divisores.
- Botón ámbar cuadrado, texto petróleo en Archivo condensada 800 mayúsculas, flecha.

### Fotografía

- Todas desaturadas (saturación 0.25 a 0.35), con lavado petróleo en `mix-blend-mode: color` y degradado al fondo cuando van detrás de texto.
- Las fotos dentro de la página (no de fondo) llevan el mismo lavado más suave; sin marco.

---

## 5. Componentes nuevos

Todos en `src/components/v4/`. Los de `src/components/void/` se retiran cuando ya nada los use.

| Componente | Tipo | Qué hace |
|---|---|---|
| `Kicker` | servidor | Etiqueta mono con flecha turquesa |
| `Display` | servidor | Titular condensado con `fit` y tamaños por breakpoint (`hero`, `xl`, `lg`, `md`) |
| `Button` | servidor | Botón ámbar (`solid`) o contorno marfil (`ghost`), con flecha |
| `Photo` | servidor | Foto con lavado petróleo (`plane` a sangre o `inline`) |
| `HeroSlides` | cliente | Hero a pantalla completa: cuatro fotos (corte con chispas, subestación de noche, techo solar, conector EV) se alternan cada 7 s con acercamiento lento; barra inferior con número, tema y progreso; al hacer scroll la foto baja y el titular se desvanece. Lavado petróleo más ligero (`.hero-photo`) para que la foto conserve luz. Con movimiento reducido: estático |
| `Manifesto` | cliente | Sección fija de 250 vh; las palabras pasan de 15% a 100% de brillo según el progreso; barra de progreso turquesa |
| `SplitFeature` | servidor | Foto con chips encima + titular, texto y botón |
| `PainRail` | cliente | Carrusel horizontal de tarjetas con filete e icono; arrastre, rueda horizontal y botones |
| `PillarTabs` | cliente | Foto a sangre, titular centrado y tres pestañas que rotan cada 6 s con barra de progreso; pausa al pasar el cursor |
| `StickySteps` | cliente | Columna de pasos que se activan al llegar al centro; foto fija a la derecha que cambia con fundido |
| `LineList` | cliente | Las cinco líneas en filas grandes con número; al pasar el cursor la foto de la línea aparece de fondo |
| `Accordion` | cliente | Lista con filetes, icono, título condensado y cuerpo que se despliega (sectores y preguntas frecuentes) |
| `Figures` | servidor | Cifras gigantes con su frase y la base de cálculo en mono |
| `CtaBand` | servidor | Cierre centrado con titular, texto y botón |
| `AboutSplit` | servidor | Titular a la izquierda, texto y viñetas mono a la derecha |
| `ContactBlock` | servidor | Panel carbón con titular, dos contactos directos y tira de fotos |
| `Header` | cliente | Transparente sobre el hero, sólido al hacer scroll; menú a pantalla completa con navegación gigante |
| `Footer` | servidor | Navegación gigante centrada, teléfono y correo a los lados, marca enorme tenue de fondo, legales abajo |

---

## 6. Mapa del sitio y contenido extendido

Rutas sin cambio: `/`, `/productos`, `/productos/{5 líneas}`, `/soluciones`, `/nosotros`, `/casos-de-exito`, `/blog`, `/blog/[slug]`, `/contacto`, `/gracias`, `/legal/*`.

### Inicio (`/`)

1. **HeroSlides.** Etiqueta "Integración industrial de punta a punta". Titular "Toda tu planta, un solo responsable." Botón "Solicitar evaluación sin costo".
2. **Manifiesto.** "Donde un instalador vende equipo, un banco vende crédito y un despacho vende la deducción, nosotros entregamos las tres cosas en una sola propuesta."
3. **SplitFeature "Una sola propuesta técnico-económica".** Chips: Diagnóstico sin costo · Ingeniería a tu curva de carga · Tecnología certificada · Forma de pago a la medida · Deducción del 100% · Comisionamiento incluido.
4. **PainRail "Tu recibo de CFE ya trae el diagnóstico".** Siete tarjetas: picos de demanda en punta, factor de potencia menor a 90%, apagones, flota a gasolina, inversión inicial detenida en comité, deducción sin aprovechar, naves con calor, filtraciones y corrosión.
5. **PillarTabs "Tu socio técnico para energía e infraestructura industrial".** Ingeniería · Suministro · Financiamiento.
6. **LineList "Cinco líneas, un mismo proyecto".**
7. **StickySteps "Del recibo de CFE al comisionamiento".** Los cuatro pasos de v3, cada uno con foto.
8. **Figures "Números de nuestras corridas".** Las tres cifras con su base de cálculo.
9. **Accordion de sectores "Hecho para plantas que no pueden parar".** Manufactura y automotriz · Alimentos y bebidas · Logística y almacenes · Comercio y retail · Agroindustria · Parques industriales y desarrolladores. Cada uno dice qué líneas aplican; no se nombra ningún cliente.
10. **CtaBand "¿No sabes si tu recibo califica?"**
11. **AboutSplit "Un solo responsable frente a ti".** Cuatro compromisos firmados en viñetas.
12. **ContactBlock "Habla con quien va a visitar tu planta".** Karla Arizmendi y Juan Carlos Meza.

### Productos (`/productos`)

Hero con foto, manifiesto corto y `LineList` a página completa con la descripción de cada línea y su número de servicios.

### Cada línea (`/productos/{linea}`) — contenido nuevo

Para las cinco líneas, en `messages/*.json` bajo `lines.{linea}`:

- `kicker` ("Línea 01 / 05 · Energía limpia y almacenamiento"), `hook` (titular corto), `sub`.
- `manifesto`: una frase que explica la línea en lenguaje de director de planta.
- `pains`: tres o cuatro problemas que resuelve (tarjetas).
- `figures`: dos o tres cifras tomadas de las fichas reales (p. ej. BESS 261 a 418 kWh, LFP de más de 7,000 ciclos, 25 a 40% de ahorro potencial; arrendamiento 2 a 6 años, PPA 10 a 15 años; deducción hasta 100% con operación mínima de 5 años).
- `faq`: cuatro o cinco preguntas frecuentes con respuesta, todas sustentadas en las fichas del catálogo (`scripts/seed-services.mjs`) o en PRODUCT.md.
- Los servicios (de Postgres) se muestran como filas con foto, título, descripción y la tabla de especificaciones en mono.
- Cierre: siguiente línea + `CtaBand`.

### Soluciones (`/soluciones`)

Las cuatro verticales por tamaño (Residencial, Comercial, Industrial y utility, Flotas) como `LineList`, más el acordeón de seis sectores industriales con qué aplica en cada uno.

### Nosotros (`/nosotros`)

Hero, la historia en tres párrafos, `PillarTabs`, `StickySteps`, certificaciones en mono grande, equipo directivo, `ContactBlock`.

### Contacto, Casos de éxito, Blog, Legales, Gracias, 404

Misma información, en la nueva voz: titulares condensados, etiquetas mono, paneles carbón. Casos de éxito sigue mostrando qué llevará cada caso, sin inventar ninguno.

---

## 7. Imágenes

**Fuente:** Unsplash (licencia Unsplash: uso comercial gratuito, sin atribución obligatoria; no se pueden revender sin modificar ni usar para un servicio de fotos competidor). Solo fotos de la licencia gratuita (`images.unsplash.com/photo-…`), ninguna de Unsplash+.

**Criterio:** industrial, de cerca, con poca luz; que funcionen desaturadas y lavadas en petróleo. Se descartaron todas las que mostraban una marca legible (robots con logotipo, señalética de fábrica, cargadores con logo).

**Ubicación:** `public/images/v4/` (50 archivos, JPEG progresivo, hasta 2400 px, calidad 74, sin metadatos). Las fotos de `public/images/site/` y `public/images/servicios/` siguen en uso (servicios del CMS, blog).

| Archivo | ID de Unsplash | Uso previsto |
|---|---|---|
| subestacion-noche | photo-1509391111737-9b07f052f6b6 | Hero (HeroSlides 02) |
| subestacion-vertical | photo-1714480293865-f579982ba5a0 | Hero en móvil, Energía |
| corte-chispas | photo-1508465818649-14a170138405 | Hero (HeroSlides 01), Construcción |
| solar-detalle | photo-1724041875334-0a6397111c7e | Energía |
| solar-techo-industrial | photo-1613665813446-82a78c468a1d | Hero (HeroSlides 03), Energía, Soluciones |
| solar-instalacion | photo-1668097613572-40b7c11c8727 | Paso de instalación |
| solar-modulos | photo-1679046410011-b6bf7ce71f22 | Energía |
| bess-pasillo | photo-1584169417032-d34e8d805e8b | Paso de operación, Energía |
| bess-celdas | photo-1742899273038-67ff67477663 | Energía, Cinco líneas |
| bess-sala | photo-1784652852605-6945598f2af3 | Energía |
| bess-gabinetes | photo-1775519520494-d12d91797a01 | Energía |
| tablero-interruptores | photo-1780444745115-a58369e913ee | Tarjetas |
| ev-conector | photo-1593941707874-ef25b8b4a92b | Hero (HeroSlides 04), Electromovilidad |
| ev-clavija | photo-1593941707882-a5bba14938c7 | Electromovilidad |
| soldadura | photo-1504328345606-18bbc8c9d7d1 | Construcción |
| esmeril-chispas | photo-1564182998523-6923112e7d6b | Construcción |
| soldadura-estructura | photo-1698664683348-f9f35b809821 | Construcción |
| soldadura-mascara | photo-1466779561253-0a08336ba2ab | Construcción |
| acero-armadura-noche | photo-1493476523860-a6de6ce1b0c3 | PillarTabs, Construcción |
| acero-armadura | photo-1609627016501-b862497c7294 | Construcción |
| acero-bn | photo-1627922529156-41f27fb6f7ac | Nosotros |
| nave-construccion | photo-1649587345666-0f4ad68aa723 | Construcción, parques industriales |
| soldador-viga | photo-1600965581129-eef8a214ec9d | Construcción |
| estructura-espacial | photo-1662120399978-738d233edbec | Construcción |
| nave-oscura | photo-1671351966431-6890f7dedcd7 | Manifiesto, 404 |
| fabrica-bn | photo-1720036237390-7cec3edda585 | Nosotros |
| tablero-medicion | photo-1758101755915-462eddc23f57 | Paso de diagnóstico |
| gabinete-control | photo-1780034766312-73825064806c | SplitFeature |
| tecnico-tablero | photo-1622426385889-4fc93a72423a | Paso de permisos e instalación |
| tecnico-careta | photo-1615774925655-a0e97fc85c14 | Contacto |
| tablero-antiguo | photo-1563456019560-2b37aa7ad890 | Factor de potencia |
| transformador | photo-1509390144018-eeaf65052242 | Energía |
| transformador-2 | photo-1744113511604-235e7010981f | Energía |
| aisladores | photo-1728808668131-76d40d112271 | Energía |
| cable-trenzado | photo-1518181835702-6eef8b4b2113 | Detalles |
| cables-negros | photo-1687038520579-8d8f24721267 | Detalles |
| linea-robotica | photo-1716191300020-b52dec5b70a8 | Sector manufactura y automotriz |
| corte-laser | photo-1735494033576-9c882e80504c | Sector manufactura |
| linea-alimentos | photo-1652211955967-99c892925469 | Sector alimentos y bebidas |
| planta-proceso | photo-1610891015188-5369212db097 | Sector alimentos y bebidas |
| almacen-racks | photo-1587293852726-70cdb56c2866 | Sector logística |
| almacen-oscuro | photo-1672552226380-486fe900b322 | Sector logística |
| logistica-aerea | photo-1565891741441-64926e441838 | Flotas, parques industriales |
| andenes | photo-1504376830547-506dedfe1fe9 | Flotas, logística |
| piso-recubrimiento | photo-1772209415876-76ea6cbc2f0c | Recubrimientos y pavimentos |
| silos | photo-1781797102954-7f4064775118 | Sector agroindustria |
| firma-oscura | photo-1635859890085-ec8cb5466806 | Paso de propuesta, Financiamiento |
| firma-bn | photo-1627514818551-db74fc995e9b | Estrategia fiscal |
| firma | photo-1450101499163-c8848c66ca85 | Financiamiento |
| ingeniero-casco | photo-1621905252472-943afaa20e20 | Nosotros |

Ninguna foto es de proyectos propios. Cuando el cliente entregue fotos de instalaciones reales, sustituyen a estas, empezando por el hero y Casos de éxito.

---

## 8. Movimiento y accesibilidad

- Toda animación de scroll se calcula con `motion/react` (`useScroll`, `useTransform`), sin bloquear el scroll nativo.
- `prefers-reduced-motion: reduce`: hero sin rotación, acercamiento ni desplazamiento, manifiesto ya revelado, pestañas sin rotación automática, carrusel sin inercia.
- En móvil el manifiesto se acorta a 220 vh.
- Contraste: texto de cuerpo en marfil 74% o más sobre negro base; marfil 30% solo en display.
- Acordeones y pestañas con `aria-expanded`, `aria-selected` y foco visible ámbar.
- Carrusel navegable con teclado (botones anterior/siguiente) y con scroll horizontal nativo.

---

## 9. Plan de trabajo

1. **Fundaciones:** fuentes (Archivo con eje `wdth`, JetBrains Mono), tokens y utilidades en `globals.css`, componentes base (`Kicker`, `Display`, `Button`, `Photo`).
2. **Marco:** `Header` y `Footer` nuevos.
3. **Inicio** completo con todos los bloques de §6.
4. **Contenido extendido** ES y EN: inicio, cinco líneas (ganchos, problemas, cifras, preguntas), sectores, pilares.
5. **Páginas de línea** (`ProductCategoryPage`) y **Productos**.
6. **Soluciones, Nosotros, Contacto.**
7. **Casos de éxito, Blog, Legales, Gracias, 404.**
8. **Limpieza:** retirar `components/void` sin uso, actualizar `DESIGN.md`.
9. **Verificación:** `npm run lint`, `npm run build`, revisión visual en 1440, 1024, 768 y 390 px en ES y EN, sin desbordes horizontales, sin encimados, movimiento reducido.

## 10. Abierto

- Publicado en producción (https://the-blvck-stone.vercel.app) el 2026-12-11, directo desde `main`.
- `.impeccable/design.json` sigue describiendo v3; regenerarlo si se vuelve a usar Impeccable.
- La imagen OG usa Archivo Narrow Bold (estática) porque el generador no lee fuentes variables.

- Logo y paleta oficiales integrados el 2026-12-11.
- Fotos de proyectos reales y casos con cifras: pendientes del cliente.
- Una sección clara (como la referencia) queda descartada por la decisión de tema oscuro único; si el cliente la quiere ver, se prueba solo en el bloque de proceso.
- Revisión legal del contenido sensible (inversión a tasa fija, programa de productividad) sigue pendiente.

## 11. Registro

| Fecha | Cambio |
|---|---|
| 2026-12-11 | Plan v4 escrito; referencia analizada; 50 fotos seleccionadas de Unsplash y optimizadas en `public/images/v4/` |
| 2026-12-11 | Fases 1 a 8 implementadas: fundaciones, encabezado y pie, inicio completo, contenido extendido ES/EN (`home`, `lines`, `sectors` en `messages/*.json`), cinco páginas de línea, Productos, Soluciones, Nosotros, Contacto, Casos, Blog, Legales, Gracias, 404 e imagen OG. `components/void` retirado. `DESIGN.md` reescrito para v4 |
| 2026-12-11 | Publicado en producción desde `main`. |
| 2026-12-11 | Paleta oficial aplicada: fondo negro #1A1B1B, paneles y lavado en petróleo #052E33, acento turquesa #2FB5AF, teal #0B7176 |
| 2026-12-11 | Logo oficial integrado (vectorial del .ai): encabezado y pie con la versión horizontal, favicon e íconos con el ícono relleno oficial, imagen OG; archivos en `public/brand/` |
| 2026-12-11 | Hero cambiado: se retira `IntroReel` (tira de fotos chicas) por `HeroSlides` a pantalla completa con fotos que se alternan |
| 2026-12-11 | Fase 9: lint y build limpios; escaneo sin desbordes horizontales ni palabras partidas en 23 rutas ES/EN a 390, 768, 1024 y 1440 px; revisión visual en escritorio y móvil |
