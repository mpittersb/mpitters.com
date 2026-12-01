# mpitters.com — Brief de diseño para desarrollo

Fuente de verdad: archivo de Figma **mpitters.com** (`6UyU7uJY2GH9uU2fCqLLts`).
Este brief describe el producto y las reglas del sistema de diseño. No define el stack técnico.
Todo lo marcado como **PENDIENTE** no está decidido: no se implementa por deducción, se consulta.

---

# Parte A — Producto y contenido

## 1. Objetivo del sitio y audiencia

- **Objetivo:** conseguir conversaciones de trabajo para Matías Pitters (Matt): un puesto full-time o un contrato.
- **Mensaje central:** 15 años en diseño, 12 de ellos en remoto, independiente e in-house. Diseña producto de principio a fin y piensa en sistemas.
- **Audiencia:** responsables de contratación de diseño y producto (founders, heads of design o product, recruiters) de empresas que trabajan en remoto, en cualquier país.
- **Uso esperado del caso de estudio:** mostrar la forma de pensar con muchas imágenes y frases cortas tipo statement, no textos largos. El detalle se cuenta luego en la entrevista.

## 2. Posicionamiento y tono

- **Posicionamiento:** *End-to-end product design*. Diseñador de producto senior, sistémico, acostumbrado al remoto (remoto desde 2014, 10 países, equipos propios e in-house). Finalista de los Webflow Awards.
- **Tono:**
  - Directo, cálido y en primera persona.
  - Frases cortas, con un contraste en itálica serif de acento ("Built *the foundations.*", "*Remote* long before it was the standard.").
- **Reglas de contenido:**
  - Matt cuenta su proceso con sus propias palabras. No se citan términos ni autores de teoría de diseño.
  - Al hablar de empresas pasadas (por ejemplo Centiment), el tono es cordial y correcto. Nunca deja mal a la empresa.
  - Idioma del sitio: inglés.

## 3. Mapa de páginas

| Página | Estado en v1 |
|---|---|
| Home (`/`) | Incluida |
| Case study · Centiment | Incluida |
| Case study · Social Radar | Fuera de v1. En la home aparece como "Releasing Dec 2026", con CTA deshabilitado |
| Case study · Appical | Fuera de v1. En la home aparece como "Releasing Dec 2026", con CTA deshabilitado |

**PENDIENTE:** rutas exactas (slugs) del case study de Centiment.

## 4. Secciones de cada página

Todas las páginas tienen este orden fijo: **Nav → secciones → Contact (Let's talk) → Footer**.

### Home

| # | Sección | Componente o frame en Figma | Intención |
|---|---|---|---|
| 1 | Nav | `Nav` | Identidad: "Matías Pitters · Product designer". No hay menú. |
| 2 | Hero | `Hero` | Posicionamiento en una frase: "15 years in design. 12 fully *remote.*" / "Independent & in-house.", con foto, pill de rol, pill de países, estado de disponibilidad y selector de color. |
| 3 | Selected work | `Work card · Centiment`, `Work card · Social Radar`, `Work card · Appical` | Llevar al case study de Centiment y anunciar los dos siguientes. |
| 4 | How I work · Map | `Map card` | Demostrar experiencia remota: título, mapa del mundo con países, diferencia horaria con el visitante y 3 métricas. |
| 5 | Contact | `Let's talk` | Conversión: formulario conversacional, más LinkedIn. |
| 6 | Footer | `Footer` | Marca, fecha de última actualización y herramientas con las que está construido. |

### Case study · Centiment

| # | Sección | Intención |
|---|---|---|
| 1 | Nav | Igual que en la home. |
| 2 | Intro (`Hero card`) | Titular "Hired for a facelift. Built *the foundations.*", subtítulo, herramientas usadas (Figma, Linear, Loom, Material Icons) y fichas de datos: Company, Based in, posicionamiento "Powerful as Qualtrics. Friendly as Typeform", Role, Duration, Industry, Model. |
| 3 | Process · OOUX | Cómo llevó el diseño a un producto hecho por desarrolladores: Question → Discover → Propose → Refine (con un bucle "Iterate") → Outcome "Objects. Relationships. *Attributes.*" |
| 4 | 02 · Design system | Sistema de diseño desde cero: 4 métricas, tokens en tres niveles, componente Label, estructura de archivos de Figma (con leyenda) y atomic design (Atom, Molecules, Organisms). |
| 5 | Collaboration | De compartir encuesta por encuesta a workspaces y equipos: diagramas Before/After y dashboard colaborativo. |
| 6 | 04 · Survey builder | Rediseño del survey builder: 16 tipos de pregunta, la ventana del builder, 3 cards de forma de trabajar (Jira → Linear, "ready for dev", ownership) y la vista del encuestado. |
| 7 | Contact | `Let's talk` |
| 8 | Footer | `Footer` |

**PENDIENTE:** la numeración de las secciones del case study ("02", "04") no es correlativa en el diseño actual. Hay que confirmar si es intencionada.

## 5. Estado del contenido

| Contenido | Estado |
|---|---|
| Textos del hero de la home | Final |
| Títulos y descripciones del case study de Centiment | Final, salvo revisión de Matt |
| Métricas del mapa: Countries 10, Companies 30+, Years remote 12 | **PENDIENTE:** el diseño dice "30+" y el perfil de Matt dice "más de 50 empresas". Hay que confirmar la cifra. |
| Lista de países (United States, Canada, Ireland, United Kingdom, Spain, Netherlands, Germany, Switzerland, Australia, New Zealand) | Final |
| Imágenes de Social Radar y Appical | Placeholder (`Image placeholder`) |
| Textos de Social Radar y Appical | Final como teaser |
| Foto de Matt (hero y Let's talk) | Final |
| Ilustraciones del case study (diagramas, ventanas de UI) | Final como diseño. Se entregan como imagen o SVG exportado (ver regla 14.8). |
| Footer: "Last update Jan '27 · Shipped Dec '26" | **PENDIENTE:** si las fechas son fijas o se calculan. |
| Footer: logos "Built with" (Vercel, Astro, Claude, Figma, Weavy) | Final como diseño |
| Destino del link de LinkedIn | **PENDIENTE:** URL |
| Destino del label "Available · Full-time / Contract →" | **PENDIENTE:** acción o destino |

## 6. Interacciones

### 6.1 Formulario Let's talk

Componente `Let's talk`. El mensaje es una sola frase con dos huecos en línea:

> "Hey Matías, I'm `[name]`. I'd love to start a conversation with you. Please reach me at `[email]`."

- **Los huecos van en línea con el texto.** Cada hueco forma parte de la frase y el texto fluye de forma continua, sin saltos de línea forzados.
- **Helper del email:** el texto "Your best email" va siempre debajo de la línea del email, centrado, y la acompaña si esa línea salta de renglón. Va posicionado de forma absoluta respecto al hueco del email y no empuja el texto.

Estados, según el frame `Let's talk · States`:

| # | Estado | Regla |
|---|---|---|
| 1 | Empty | Los dos huecos se ven como línea vacía y se muestra "Your best email". |
| 2 | Focus name | El hueco del nombre tiene el foco. |
| 3 | Typing name | El texto escrito sustituye a la línea vacía y forma parte de la frase. |
| 4 | Focus email | El hueco del email tiene el foco y "Your best email" sigue visible. |
| 5 | Typing email | Mientras se escribe el email, "Your best email" ya no se muestra. |
| 6 | Filled | Con los dos campos completos y el email válido, el botón Send se habilita. |
| 7 | Success (Mon–Thu) | Mensaje: "Thanks, `[name]`. I'll get back to you at `[email]` today or tomorrow, `[weekday]`." `[weekday]` = mañana (enviado un martes → "Wednesday"). |
| 8 | Success (Fri–Sun) | Mensaje: "Thanks, `[name]`. I'll get back to you at `[email]` over the weekend if I can, or on Monday at the latest." |

**Envío (decidido 2026-12-01, todos los breakpoints y dispositivos):**
- Botón Send, variante `outline` de `Button`, debajo de la frase y alineado a la izquierda. Sin hint "Press Enter".
- Deshabilitado (disabled real) hasta que los dos campos son válidos.
- Al pulsarlo deshabilitado, o con Enter en el email, aparece a su derecha, centrado en vertical, lo que falta: "Add your name and email." · "Add your name." · "Add a valid email.". Desaparece al escribir.
- Enter en el nombre pasa al email. Con todo válido, Enter en el email envía.
- Sending: el botón pasa a decir "Sending…". En la confirmación (Success) el botón desaparece.
- Fallo de envío: "Something went wrong. Please try again in a moment." junto al botón, que vuelve a estar habilitado.
- Sábado y domingo: mismo mensaje de éxito que el viernes.
- El día de la semana del mensaje de éxito se calcula en la hora de Madrid (`Europe/Madrid`), decidido 2026-12-01.
- Todos los estados se ven en `/lab/lets-talk`.

**PENDIENTE:**
- Envío: Resend, de `web@mpitters.com` a `me@mpitters.com`; falta configurar `RESEND_API_KEY` en Vercel.

### 6.2 Time zone

Componente `Time zone`, con las variantes `Behind`, `Ahead` y `Same`.

- **Posición:** es la primera de las 4 cajas de métricas del mapa (`Metric card · Time zone`).
- **Contenido:** el caption ("We're 6 hours apart") y un diagrama: bandera del visitante con un anillo de color de acento, línea de puntos con la diferencia ("−6H" / "+10H"), y bandera de España (Matt).
- **Variantes:**
  - `Behind`: el visitante va por detrás de Matt, y su bandera va a la izquierda.
  - `Ahead`: el visitante va por delante, y su bandera pasa a la derecha (decidido 2026-12-01).
  - `Same`: "We're in the same time zone".
- **Ancho del diagrama:** ocupa exactamente el ancho interior de la caja. La bandera izquierda toca el padding izquierdo, la derecha toca el padding derecho, y la línea se estira entre las dos con la etiqueta centrada.

**Decidido 2026-12-01:**
- **País del visitante:** se deduce de la zona horaria del navegador (tabla zona → país de `countries-and-timezones`), sin IP ni permisos.
- **Banderas:** cualquier país (`flag-icons`, versión cuadrada); las 10 de Figma tienen prioridad. Cada visitante descarga solo la suya.
- **Sin datos** (p. ej. zona `UTC`): icono de globo en lugar de bandera.
- **Medias horas:** se muestran tal cual: "+4.5H", "+4.75H" (Nepal).

### 6.3 Selector de color

Componente `Color tab`, que contiene 5 `Color swatch`.

- **Orden fijo:** Blue, Purple, Green, Orange, Red.
- **Swatch:** cada uno es un círculo partido, `accent` a la izquierda y `accent-tint` a la derecha.
- **Comportamiento de radio:** solo hay uno seleccionado, y el seleccionado lleva un anillo. El valor por defecto es Blue.
- **Efecto:** al seleccionar un color se cambia el modo de la colección `Accent`, que cambia a la vez `accent` y `accent-tint` en todo el sitio. Ver sección 12.
- **Orientación:** `Horizontal` en Desktop, Laptop y Tablet (arriba a la derecha de la caja del hero) y `Vertical` en Mobile.

**PENDIENTE:**
- Si la elección se recuerda entre visitas.
- Si la foto del hero cambia con el color. Está previsto a futuro y queda fuera de v1.

### 6.4 Mapa

Solo en la home, sección How I work.

| Breakpoint | Comportamiento |
|---|---|
| Desktop (≥ 1440) | Mapa del mundo (`Map canvas`, 1296 × 518) con pills de país colocadas sobre él, centrado. |
| Laptop (1024–1439) | El mismo mapa centrado. Al estrecharse se esconde por los laterales de la caja gris, sin escalarse. |
| Tablet (768–1023) | Sin mapa. Lista de pills de país (`Country chip`) en filas que hacen wrap. |
| Mobile (< 768) | Lista de pills de país en wrap. |

**PENDIENTE:** si las pills del mapa tienen hover o tooltip. En el diseño son estáticas.

### 6.5 Tabs (`Block label`)

- **Qué son:** etiquetas de esquina de caja con radio negativo (`Placement=Corner` en la esquina de la caja, `Placement=Inset` desplazada hacia dentro).
- **Rol:** son un elemento de rotulación, no pestañas navegables.
- **Interactiva:** solo el `Tab · Availability` del hero lleva flecha. **PENDIENTE:** su acción.
- **Resto de block labels:** "Send me a message", "Releasing Dec 2026" y los labels de las ilustraciones son estáticos.

### 6.6 Otras interacciones

- **Botón "View case study" de Centiment:** navega al case study.
- **Botones de Social Radar y Appical:** variante `Disabled`, sin acción.
- **Pill LinkedIn (`Pill · LinkedIn`):** link externo con icono de flecha diagonal.
- **PENDIENTE:**
  - Estados hover, focus y active de botones, pills y links.
  - Animaciones o transiciones.

## 7. Fuera de la versión 1

- Case studies de Social Radar y Appical: solo teaser.
- Cambio de la foto del hero según el color elegido.
- **PENDIENTE:** confirmar si quedan fuera el modo oscuro, el multi-idioma y la analítica. No están diseñados.

---

# Parte B — Reglas del sistema de diseño

## 8. Arquitectura de tokens

### 8.1 Colecciones

| Colección | Modos | Para qué |
|---|---|---|
| `Portfolio · Primitives` | `Value` | Valores crudos del sitio: color, radio y tipografía. Nunca se aplican directamente a la UI. |
| `Portfolio · Tokens` | `Light` | Tokens semánticos del sitio: superficies, texto, iconos, bordes, sombras, radios y escala tipográfica `type/*`. Todo alias de `Portfolio · Primitives`. |
| `Artwork · Primitives` | `Value` | Valores crudos exclusivos de las ilustraciones (mockups de UI de Centiment). |
| `Artwork · Tokens` | `Light` | Tokens semánticos de las ilustraciones (`showcase/*`, `browser/*`, `type/ui-*`, `type/mono-*`, radios de UI de producto). Alias de `Artwork · Primitives` o de `Portfolio · Primitives`. |
| `Accent` | `Blue`, `Purple`, `Green`, `Orange`, `Red` | Color de acento seleccionable: `accent`, `accent-tint`. |
| `Layout` | `Desktop`, `Laptop`, `Tablet`, `Mobile` | Espaciado, radios de caja, anchos máximos y mínimos que cambian por breakpoint. |

### 8.2 Quién puede referenciar a quién

1. Los componentes y las páginas del sitio solo usan `Portfolio · Tokens`, `Accent` y `Layout`.
2. `Portfolio · Tokens` solo hace alias a `Portfolio · Primitives`.
3. Las ilustraciones (`Artwork · …`) usan `Artwork · Tokens`. Pueden usar también `Portfolio · Tokens` cuando representan UI del portfolio.
4. `Artwork · Tokens` solo hace alias a `Artwork · Primitives` o a `Portfolio · Primitives`.
5. Ningún componente del sitio usa un token `Artwork · …`.
6. Ningún elemento usa un primitivo directamente (`neutral/950`, `blue/500`…). Siempre pasa por un token semántico.
7. El modo de `Layout` lo fija el breakpoint de la página. Los componentes no fijan modo propio.

### 8.3 Primitivos del sitio (`Portfolio · Primitives`)

- **Color:**
  - `neutral/0` #ffffff, `neutral/50` #f5f5f4, `neutral/200` #d6d6d1, `neutral/400` #8f8e91, `neutral/500` #6e6e6a, `neutral/700` #4a4a48, `neutral/950` #141414
  - `blue/100` #d9f0ff, `blue/500` #0099ff, `blue/700` #0070c0
  - `green/700` #2e7d32, `amber/700` #9a6700
  - `alpha/black-6` #141414 al 6 %, `alpha/black-35` #141414 al 35 %
- **Radio:** `radius/16` 16, `radius/24` 24, `radius/40` 40, `radius/full` 9999
- **Familia tipográfica:** `font/family/serif` Newsreader, `font/family/sans` Inter, `font/family/mono` JetBrains Mono
- **Peso tipográfico:** `font/weight/light` Light, `font/weight/light-italic` Light Italic, `font/weight/regular` Regular, `font/weight/medium` Medium, `font/weight/semibold` Semi Bold
- **Tamaño tipográfico (`font/size/*`):** 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 26, 28, 32, 34, 40, 52, 56, 72, 80

### 8.4 Tokens semánticos del sitio (`Portfolio · Tokens`)

| Token | Alias |
|---|---|
| `bg/page` | `neutral/0` |
| `bg/surface` | `neutral/50` (caja gris) |
| `bg/surface-raised` | `neutral/0` (cards blancas sobre la caja gris) |
| `bg/inverse` | `neutral/950` |
| `bg/accent-subtle` | `blue/100` |
| `bg/accent` | `blue/500` |
| `bg/success` | `green/700` |
| `text/primary` | `neutral/950` |
| `text/secondary` | `neutral/700` |
| `text/tertiary` | `neutral/500` |
| `text/subtle` | `neutral/400` |
| `text/accent` | `blue/700` |
| `text/accent-display` | `blue/500` |
| `text/on-accent` | `neutral/0` |
| `text/success` | `green/700` |
| `text/warning` | `amber/700` |
| `icon/default` | `neutral/500` |
| `icon/strong` | `neutral/950` |
| `icon/accent` | `blue/500` |
| `icon/on-accent` | `neutral/0` |
| `icon/success` | `green/700` |
| `border/divider` | `neutral/200` |
| `border/accent` | `blue/500` |
| `border/on-surface` | `neutral/0` |
| `shadow/ring` | `alpha/black-6` |
| `shadow/drop` | `alpha/black-35` |
| `map/land` | `neutral/200` |
| `radius/card` | `radius/16` (16) |
| `radius/media` | `radius/24` (24) |
| `radius/pill` | `radius/full` (9999) |
| `radius/sticker` | `radius/40` (40) |

La escala tipográfica `type/*` está en la sección 11.

### 8.5 Acento (`Accent`)

| Modo | `accent` | `accent-tint` |
|---|---|---|
| Blue (por defecto) | #1e9ee4 | #dbeffb |
| Purple | #8e5be8 | #ede5fb |
| Green | #1fb57a | #dbf3ea |
| Orange | #f5891f | #fdecdb |
| Red | #eb4b4b | #fce2e2 |

### 8.6 Layout (`Layout`)

| Token | Desktop | Laptop | Tablet | Mobile |
|---|---|---|---|---|
| `space/page-margin` | 56 | 32 | 32 | 16 |
| `space/gap` | 20 | 20 | 20 | 16 |
| `space/header-padding` | 40 | 32 | 32 | 16 |
| `space/content-inset` | 60 | 52 | 52 | 32 |
| `radius/box` | 32 | 32 | 32 | 24 |
| `radius/inner` | 12 | 12 | 12 | 8 |
| `size/container-max` | 1808 | 1808 | 1808 | 1808 |
| `size/container-max-half` | 894 | 894 | 894 | 894 |
| `size/card-min-3col` | 400 | 700 | 700 | 0 |
| `size/legend-pair-min` | 416 | 700 | 460 | 0 |
| `space/window-inset` | 112 | 112 | 40 | 40 |
| `size/window-slot` | 1328 | 1328 | 1184 | 1184 |

### 8.7 Ilustraciones (`Artwork · Tokens`)

- **Uso:** solo se usan dentro de las ilustraciones del case study.
- **Grupos:**
  - colores `showcase/*`
  - botones de ventana `browser/close`, `browser/minimize`, `browser/maximize`
  - `bg/muted`, `bg/glass`, `border/frame`, `border/annotation`, `text/annotation`, etc.
  - radios de UI de producto: `radius/checkbox` 1.5, `radius/swatch` 3, `radius/input` 4, `radius/swatch-card` 6, `radius/thumb` 10, `radius/tile` 12
  - tipografía de UI `type/ui-16` … `type/ui-8-5`, `type/mono-caps`, `type/mono-code`, `type/mono-name`
- **Regla:** estos tokens nunca se usan fuera de una ilustración.

## 9. Espaciado

### 9.1 Los cuatro sistemas de espaciado

| Sistema | Token | Se usa para | Nunca se usa para |
|---|---|---|---|
| Margen de página | `space/page-margin` | Padding izquierdo y derecho de cada sección y de `Nav` y `Footer` | Padding interior de una caja |
| Gap | `space/gap` | (a) Separación vertical entre secciones de primer nivel. (b) Separación entre cajas hermanas. (c) Padding del `Container 1920` dentro de cada caja. (d) Padding de las cards interiores (`Fact card`, cards de 3 columnas). | Margen de página |
| Inset de texto en caja | `space/header-padding` | Padding del bloque de texto dentro del `Container 1920`, por ejemplo en `Section header` | Cajas sin texto |
| Inset de contenido global | `space/content-inset` | Padding horizontal del `Container 1920` de `Nav` y `Footer`, para que su texto se alinee con los titulares de las cajas | Cajas de sección |

### 9.2 Reglas

1. **Separación entre secciones:** la separación vertical entre secciones de primer nivel es siempre `space/gap`, y es el mismo valor en toda la página.
2. **Margen lateral:** toda sección tiene padding lateral `space/page-margin` y ningún padding vertical.
3. **Cajas:** una caja (gris o con borde) no tiene padding propio. El padding lo lleva su `Container 1920`, con valor `space/gap` en los cuatro lados.
4. **Bloques de texto:**
   - Dentro del `Container 1920`, el bloque de texto añade un padding lateral de **40 en Desktop** y **32 en Laptop/Tablet**.
   - En Mobile no hay `Container 1920`: la caja lleva padding `space/gap` (16) y el bloque de texto 16.
5. **Alineación del texto:** el borde izquierdo de todo titular, eyebrow y texto coincide con el texto de `Nav` y de `Footer`:
   - Desktop: `space/page-margin` 56 + 20 + 40 = **116**
   - Laptop/Tablet: 32 + 20 + 32 = **84**
   - Mobile: 16 + 16 + 16 = **48**
6. **Mismo borde a la derecha:** los textos, las imágenes, las ilustraciones y las métricas terminan en el mismo borde que el resto de contenidos de la página, tanto al ampliar como al reducir.
7. **Ejemplos concretos (Desktop, 1440):**
   - **Margen de página:** 56 desde el borde del viewport hasta la caja gris.
   - **Padding interior de caja:** 20 desde el borde de la caja gris hasta la imagen o card interior.
   - **Inset de texto:** 40 desde el contenedor hasta el titular.
   - **Separación entre secciones:** 20 entre la caja del hero y la de Selected work.
   - **Separación entre cards hermanas:** 20 entre las dos cards "Releasing Dec 2026".
8. **PENDIENTE:** en Laptop y Tablet algunos bloques de texto de la home (por ejemplo la cabecera del mapa) siguen con padding interior 40 en vez de 32. La decisión es unificar a 32 en todas las secciones de Laptop/Tablet, pero no está aplicado en todos los frames.

## 10. Construcción

### 10.1 Anidado

```
Sección            padding lateral = space/page-margin
└─ Caja            fondo bg/surface · radio radius/box · padding 0 · ancho completo
   └─ Container 1920   ancho Fill · máx. size/container-max (1808) · padding space/gap · centrado
      ├─ Bloque de texto   padding lateral 40 (Desktop) / 32 (Laptop, Tablet)
      └─ Card interior     fondo bg/surface-raised · radio radius/inner · padding space/gap
         └─ Contenido
```

1. **"Container 1920":** es el nombre del patrón. Toda caja de contenido lo usa: hero, work cards, mapa, Let's talk, cabeceras y cards con padding del case study.
2. **Filas de dos cajas:** cada caja usa `Container 1920 · half`, con máx. `size/container-max-half` (894). El contenido queda pegado al centro: alineado a la derecha en la caja izquierda y a la izquierda en la derecha.
3. **Regla de ancho:** el contenedor ocupa el ancho disponible hasta su máximo. Por encima, la caja sigue creciendo y el contenido queda centrado y fijo.

### 10.2 Radios (concéntricos)

| Nivel | Token | Valor |
|---|---|---|
| Caja | `radius/box` | 32 (Desktop, Laptop, Tablet) / 24 (Mobile) |
| Card interior | `radius/inner` | 12 / 8 |
| Pills, chips, botones, Info pill, Country chip | `radius/pill` | 9999 |
| `Tag`, radio negativo de `Block label` y de `Color tab` | `radius/card` | 16 |
| Imágenes (media) | `radius/media` | 24 |
| Stickers | `radius/sticker` | 40 |

- **Regla de concentricidad:** radio interior = radio exterior − padding (32 − 20 = 12; 24 − 16 = 8).
- **Radio negativo:** el de `Block label` y `Color tab` se construye con border-radius (un círculo con borde grueso recortado), nunca con un trazado SVG.
- **Esquinas bajo un label:** cuando un `Block label` con `Placement=Corner` ocupa la esquina de una caja, esa esquina de la caja es recta (radio 0). Con `Placement=Inset` la caja mantiene sus cuatro esquinas redondeadas.

### 10.3 Superficies y sombras

1. **Página:** `bg/page`.
2. **Caja de sección:** `bg/surface`.
3. **Card sobre caja:** `bg/surface-raised`, sin sombra.
4. **Cards "Releasing Dec 2026":** sin relleno, con borde punteado `border/divider` de 2 px, que no cuenta en el layout.
5. **Pills flotantes** (Info pill, Remote pill, pills de Let's talk y LinkedIn):
   - fondo `bg/surface-raised`;
   - borde `shadow/ring`;
   - sombra drop de 44 de blur, offset y 20, spread −26.5, color `shadow/drop`.
6. **Elementos que reciben sombra:** solo las pills flotantes llevan sombra. Las cajas y las cards nunca la llevan.

### 10.4 Layout y grid

1. **Construcción:** todo es auto layout (flex). Las únicas posiciones absolutas permitidas son:
   - `Block label` / `Color tab` anclados a esquinas;
   - las pills flotantes sobre la foto;
   - las fotos recortadas;
   - el helper "Your best email";
   - el interior de las ilustraciones.
2. **Filas que se reorganizan:** son wraps con ancho mínimo por elemento, no breakpoints.

   | Fila | Regla | Resultado |
   |---|---|---|
   | Cards "Releasing Dec 2026" (home) | **Por modo (D14)**, no wrap | 2 columnas en Desktop (≥ 960), 1 por debajo |
   | Filas de 2 cards del case study (tokens/chip, before/after) | mín. 598 | 2 → 1 |
   | Filas de 3 cards (Atom/Molecules/Organisms, Tooling/Ready for dev/Ownership) | mín. `size/card-min-3col` | 3 columnas en Desktop, 1 en Laptop/Tablet, nunca 2 + 1. **PENDIENTE:** ver regla 14.9 |
   | Métricas (4 cajas) | 2 parejas, pareja mín. 560, caja mín. 270 | 4 en fila → 2 × 2 → 1 por fila en Mobile |
   | Fact cards del case study | 4 parejas | Igual que las métricas |
   | Leyenda de archivos de Figma | 3 parejas, mín. `size/legend-pair-min`, la sexta celda vacía | 1 × 6 en Desktop, 2 × 3 en Laptop/Tablet |
   | Tipos de pregunta | wrap, mín. 220 | Se reorganiza por ancho |
   | Pills de país (Tablet, Mobile) | wrap, ancho según contenido | Se reorganiza por ancho |

3. **Sin huérfanos:** cuando una fila no debe dejar un elemento solo en la última línea, se agrupa en parejas.
4. **Imágenes de case study:** alto fijo de **600** en Desktop, Laptop y Tablet. En Mobile tienen su alto propio.
5. **Ilustraciones de cards de 3 columnas:** siempre centradas en horizontal y vertical, en todos los breakpoints. El label va anclado abajo a la izquierda.
6. **Ventanas de UI (Dashboard, Survey builder, Respondent view):**
   - Ancho fijo de 1104 y anclaje izquierdo con `space/window-inset`; lo que no cabe se esconde por la derecha.
   - Por encima de `size/window-slot` quedan centradas.

## 11. Tipografía

| Uso | Estilo | Fuente |
|---|---|---|
| Titular del hero de la home | `Display/LG` + `Display/LG Italic` | Newsreader Light 72/73.4 |
| Titular del case study | `Display/XL` + `Display/XL Italic` | Newsreader Light 80/81.6 |
| Titular de work card y de sección del case study | `Heading/H1` + `Heading/H1 Italic` | Newsreader Light 52/54.1 |
| Subtítulo del hero | `Heading/H3` | Newsreader Light 34/37.4 |
| Titular de card de 3 columnas | `Heading/H5` | Newsreader Light 28/30.8 |
| Valor de fact card | `Heading/H6` | Newsreader Light 26/28 |
| Número de métrica | `Display/Stat` | Newsreader Light 56/50.4 |
| Texto del formulario Let's talk | Serif. **PENDIENTE:** estilo exacto; en Desktop es 44 px y en Mobile 34 px, sin text style asignado. | Newsreader |
| Texto de work card de la home | `type/body/xl` | Inter Regular 26/42 |
| Descripción de sección | `Body/LG` | Inter Regular 18/29 |
| Texto de card | `Body/MD` | Inter Regular 15/24 |
| Texto secundario o subtexto | `Body/SM` | Inter Regular 14/22 |
| Valor de pill (Info pill, Remote pill) | `Title/MD` | Inter Semi Bold 20/24 |
| Botones | `Label/LG` | Inter Medium 16/19 |
| Pills de país | Inter Semi Bold 15 | — |
| Eyebrow de sección y de hero | `Eyebrow/LG` | JetBrains Mono 13/13, +1.04, MAYÚSCULAS |
| Eyebrow de pill, card, footer, label de métrica | `Eyebrow/MD` | JetBrains Mono 12/12, +0.96, MAYÚSCULAS |
| Etiquetas de diagrama y fact card | `Eyebrow/SM` | JetBrains Mono 11/11, +0.88, MAYÚSCULAS |
| Etiquetas mínimas | `Eyebrow/XS` | JetBrains Mono 10/10, +0.8, MAYÚSCULAS |
| UI dentro de ilustraciones | `Artwork/UI/*`, `Artwork/Mono/*` | Solo en ilustraciones |

### 11.1 Reglas de tipografía

1. **Por familia:**
   - Los titulares, los números grandes y el formulario van siempre en serif (Newsreader Light).
   - El texto corrido y la UI van en sans (Inter).
   - Los eyebrows y las etiquetas técnicas van en mono (JetBrains Mono), siempre en mayúsculas.
2. **Itálica serif de acento:**
   - **Uso:** se aplica solo a un fragmento del titular, el que da el giro de la frase ("*remote.*", "*the foundations.*", "*a product*", "*built like a product.*", "*Remote*", "*working as a team.*").
   - **Variante:** se usa siempre la variante `… Italic` del mismo estilo, con su propio letter-spacing (`…/letter-spacing-italic`).
   - **Color:** el fragmento en itálica usa `text/accent-display`.
   - **Prohibido:** la itálica nunca se usa en texto corrido, en eyebrows ni en botones.
3. **Line-height:**
   - Los line-heights de la tabla son los definitivos.
   - Inter en cards usa line-height amplio: `Body/MD` 24 y `type/body/xl` 42.
4. **Titulares responsive:** en Laptop/Tablet los titulares de case study mantienen el mismo estilo que en Desktop. Por ejemplo, los titulares de "Releasing Dec 2026" usan `Heading/H1`, igual que "Hired for a facelift". **PENDIENTE:** escalado tipográfico en Mobile.

## 12. Color y tema

1. **Qué cambia al cambiar el tema:** el selector de color cambia el modo de la colección `Accent`. Solo cambian `accent` y `accent-tint`.
2. **Dónde se usa `accent`:**
   - eyebrows de pill;
   - iconos de pill;
   - anillo del visitante en `Time zone`;
   - logo de LinkedIn;
   - mitad izquierda del `Color swatch`.
3. **Dónde se usa `accent-tint`:**
   - fondo circular de los iconos de pill;
   - mitad derecha del `Color swatch`.
   - Nunca se usa amarillo como tint.
4. **PENDIENTE:** `text/accent-display` (itálicas de acento), `text/accent`, `icon/accent`, `border/accent`, `bg/accent` y `bg/accent-subtle` siguen apuntando a `blue/*` y **no** cambian con el selector. Hay que decidir si pasan a ser alias de `accent` / `accent-tint`.
5. **Tokens que no cambian nunca:** neutros, success (`green/700`) y warning (`amber/700`).
6. **Modo oscuro:** no existe. La colección `Portfolio · Tokens` solo tiene el modo `Light`.

## 13. Responsive

### 13.1 Breakpoints

| Nombre | Rango | Modo de `Layout` |
|---|---|---|
| Desktop | ≥ 1440 | `Desktop` |
| Laptop | 1024–1439 | `Laptop` |
| Tablet | 768–1023 | `Tablet` |
| Mobile | < 768 | `Mobile` |

Los artboards de referencia en Figma son los de transición: 1440 / 1439 / 1024 / 1023 / 768 / 767 / 390, para la home y para Centiment.

### 13.2 Qué cambia en cada breakpoint

| Elemento | Desktop | Laptop | Tablet | Mobile |
|---|---|---|---|---|
| Tokens | Valores de `Desktop` | `Laptop` | `Tablet` | `Mobile` |
| `Nav`, `Footer` | `Breakpoint=Desktop` | `Breakpoint=Desktop` | `Breakpoint=Desktop` | `Breakpoint=Mobile` |
| `Hero` | `Breakpoint=Desktop`: con la pill "Product designer · Matías Pitters" | `Breakpoint=Tablet`: sin esa pill | `Breakpoint=Tablet` | `Breakpoint=Mobile` |
| `Let's talk` | `Breakpoint=Desktop` | `Breakpoint=Desktop` | `Breakpoint=Desktop` | `Breakpoint=Mobile` |
| Mapa | Mapa del mundo | Mapa recortado lateralmente | Lista de pills | Lista de pills |
| Métricas | 4 en fila | 4 en fila | 2 × 2 | 1 por fila |
| Work cards "Releasing" | 2 columnas | 2 columnas hasta 1280, 1 por debajo | 1 columna | 1 columna |
| Cards de 3 columnas (case study) | 3 columnas | 1 columna (**PENDIENTE**, ver 14.9) | 1 columna | 1 columna |
| Leyenda de archivos de Figma | 1 × 6 | 2 × 3 | 2 × 3 | Diseño mobile propio |
| Ventanas de UI | Centradas | Ancladas a la izquierda (112), recortadas por la derecha | Ancladas a la izquierda (40) | Ancladas arriba a la izquierda (40) |

`Hero` `Breakpoint=Tablet` cubre Laptop y Tablet. **PENDIENTE:** renombrar las variantes con la nueva nomenclatura.

### 13.3 Comportamiento del hero

- **Desktop:**
  - Dos columnas, "Text" y "Photo area": cada una Fill, con "Text" de mín. 450 y "Photo area" de mín. 680.
  - La pill "Product designer" va anclada al borde izquierdo de "Photo area", en x 64. Hasta 1592 de viewport va pegada bajo la cara de Matt. Por encima se separa de la foto, porque se queda en el centro mientras la foto sigue anclada a la derecha.
  - La pill "10 countries" va anclada a la izquierda.
- **Laptop/Tablet:**
  - "Text" mín. 370; "Photo area" Fill con mín. 612.
  - La foto va anclada a la derecha. Cuando el texto llega a su mínimo, la foto se esconde por el borde derecho de la caja, siguiendo su esquina redondeada.
  - La cabeza sobresale por encima de la caja y la foto queda por encima del selector de color.
- **Mobile:**
  - De 390 a 640 la foto crece y se desplaza a la vez (interpolación lineal entre los estados de 390 y de 640). La pill "Product designer" va fija a un punto de la foto.
  - A partir de 640 nada cambia.
  - La pill "10 countries" queda anclada a la izquierda hasta que la foto la alcanza.
  - La caja gris mide siempre 544 de alto.
- **Recorte de la foto:** la imagen usa siempre el mismo recorte en todos los breakpoints (100 % del ancho de su marco, alineada arriba). Lo que cambia es el tamaño y la posición del marco.

### 13.4 Comportamiento de Let's talk

- **Desktop/Laptop/Tablet:**
  - Columna "Visual" (Fill, máx. 346) y "Form" (Fill, mín. 400).
  - Cuando el formulario llega a su mínimo, Matt y sus dos pills se desplazan juntos hacia la izquierda y la caja los esconde por su borde izquierdo.
  - La pill "Let's talk" va siempre en el mismo punto respecto a la cara, por debajo de la foto en capas y por fuera del recorte de la caja.
- **Foto (todos los breakpoints):**
  - Sobresale por arriba de la caja y se corta por abajo.
  - Si la caja es más alta que la foto, la foto se pega al borde inferior.
- **Mobile:**
  - A 390 la foto se corta por la izquierda de la caja. Al ampliar se desplaza 1:1 a la derecha hasta quedar centrada, y luego se mantiene centrada.
  - La foto tiene alto fijo (350 visibles), anclada abajo. El alto de la caja depende del texto, no de la foto.

### 13.5 Regla de 2560: "las cajas crecen, el contenido queda fijo"

1. Las cajas grises, las cards con borde y el footer ocupan siempre todo el ancho disponible menos `space/page-margin`.
2. El contenido de cada caja vive en su `Container 1920`, que nunca supera `size/container-max` (1808 = 1920 − 2 × 56) y queda centrado.
3. Los labels de esquina del hero (`Tab · Availability`, `Tab · Colors`) se quedan en su posición de 1920, dentro del contenedor, con `Placement=Inset`. No siguen a la esquina de la caja.
4. **Prohibido:** usar paddings calculados para centrar contenido en pantallas anchas. Siempre se hace con contenedor Fill + max-width.

## 14. Prohibiciones y excepciones

### 14.1 Prohibido

1. Usar un primitivo directamente en la UI.
2. Usar tokens `Artwork · …` fuera de las ilustraciones.
3. Poner padding en una caja de sección. El padding va en su `Container 1920`.
4. Usar valores de espaciado, radio o color que no sean tokens. Las excepciones son los anchos mínimos de wrap documentados en 10.4 y los offsets de posición de las pills.
5. Construir radios negativos con trazados SVG.
6. Añadir sombras a cajas o cards.
7. Usar itálica en texto que no sea el fragmento de acento de un titular.
8. Dejar un elemento huérfano en una fila (por ejemplo métricas 3 + 1 o leyenda 4 + 2). Se usan parejas.
9. Escalar el mapa para que quepa: se recorta. Los artworks y las ventanas de UI sí se escalan, pero solo con el modelo de tres capas (D16): caja, inset y arte, cada uno por breakpoint. La escala va siempre respecto al tamaño nativo, y lo que no cabe en la caja se recorta. Nunca se escala para "que quepa" de forma fluida.
10. Cambiar el recorte de la foto por breakpoint.

### 14.2 Excepciones

1. **Ilustraciones:** dentro de un "Artwork" la composición es libre (posiciones absolutas) y se exporta como imagen o SVG. No se reconstruye con el sistema.
2. **Mobile no tiene `Container 1920`:** la caja lleva directamente padding `space/gap`.
3. **Esquina recta bajo `Block label`:** una caja con un label `Placement=Corner` tiene radio 0 en esa esquina.
4. **Cards "Releasing Dec 2026":** sin fondo, con borde punteado. El label "Releasing Dec 2026" es `Surface=Outline`.
5. **Ventanas de UI:** ancho fijo de 1104 aunque no quepan.
6. **Mapa (Desktop/Laptop):** ancho fijo de 1296, centrado y recortado.
7. **Pills flotantes:** no siguen la retícula. Se posicionan en relación con la foto de Matt.
8. **Card "Every decision has an owner":**
   - Su ilustración es más ancha que la card.
   - Se centra el bloque de avatares y el componente de la derecha se recorta, como en el diseño original.
9. **PENDIENTE — filas de 3 columnas en Laptop:**
   - La intención es: 3 columnas iguales en el extremo superior de Laptop y, por debajo de un punto, la primera card a todo el ancho y las otras dos en 2 columnas.
   - En Figma no se puede representar con wrap automático. Ahora mismo hay 3 columnas en Desktop y 1 columna en Laptop/Tablet.
   - Hay que decidir el punto de cambio. La solución de referencia sería: `grid-template-columns: repeat(3, 1fr)` y, por debajo del punto, `1fr 1fr` con la primera card en `grid-column: 1 / -1`.

### 14.3 Otros puntos PENDIENTES

1. **Process diagram (Process · OOUX) en Laptop/Tablet:** ancho fijo de 1288. Hoy se recorta por los lados y oculta texto de los pasos. Hay que decidir si se recorta o si se usa la versión apilada de mobile.
2. **Estados hover y focus** de todos los elementos interactivos.
3. **Accesibilidad:** foco visible, textos alternativos de las ilustraciones y contraste de `text/subtle` sobre `bg/surface`.
