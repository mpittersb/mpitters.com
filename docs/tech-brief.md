# mpitters.com: brief técnico

Complementa a [mpitters-design-brief.md](mpitters-design-brief.md). El brief de diseño define **qué** se construye y con qué reglas. Este documento define **cómo** se construye en código.

Si los dos documentos chocan, manda el de diseño, con una excepción: la sección 1 de este documento, que recoge decisiones posteriores al brief de diseño.

---

## 1. Decisiones que actualizan el brief de diseño

Tomadas el 2026-11-29.

| # | Tema | Decisión | Afecta a |
|---|---|---|---|
| D1 | `space/header-padding` en Laptop | **32** (ya corregido en Figma). El texto queda alineado a 84 con `Nav` y `Footer`. | 8.6, 9.2 |
| D2 | Before / After | Columnas **2fr / 3fr** desde Tablet L (1024); una columna en Tablet y Mobile, con "Before" de 400 de alto. | 10.4 |
| D3 | Detalles de layout | Figma se sigue puliendo, pero la estructura se monta ya. Las medidas finas pueden cambiar; la arquitectura no. | — |
| D4 | Puntos de cambio | Los cambios de layout se producen en los **breakpoints**, no en puntos intermedios. Desde D13 son los 4 modos de `Layout`: Mobile < 512 · Tablet 512–767 · Tablet L 768–959 · Desktop ≥ 960 (antes 1440, 1280, 1024 y 768). La work card de Centiment en la home va en horizontal desde Tablet L (≥ 768). | 10.4, 13 |
| D5 | CTA en Mobile | "View case study" es solo icono (círculo de 50 × 50). | 6.6 |
| D6 | Tipografía en Mobile | Se usan los estilos que ya están en Figma: `Heading/LG` (40/41.6) y `Title/LG` (22/26.4). También existen `Label/SM` y `shadow/soft`. | 11 |
| D7 | Sistemas de tokens | Hay **dos** sistemas: el del sitio (`Portfolio · *`, `Accent`, `Layout`) y el de las ilustraciones (`Artwork · *`). Los dos entran en código, separados (ver 4.4 y D12). | 8 |
| D9 | Breakpoints (**sustituida por D13**) | Figma tiene 5 modos de `Layout` (Desktop 1440 · Laptop 1280 · Tablet L 1024 · Tablet 768 · Mobile). En código hay **4**: el modo Laptop no se usa (D11). | 13 |
| D10 | Pills flotantes (escala **sustituida por D13**) | Padding y gap con `space/pill-inset`, `space/pill-inset-end` y `space/pill-gap` (más pequeños en Mobile). **Ninguna pill lleva escala propia** (ni la Remote de Mobile, antes al 72 %): solo la reducción general de D11. | 10.3 |
| D11 | Escala (**sustituida por D13**) | El sitio se ve a **2/3** del tamaño de Figma desde Tablet hacia arriba; Mobile no se reduce. Figma y `design/tokens.json` no cambian: el generador aplica el factor (`code.scale`) y redondea. Breakpoints en el navegador: **512 / 768 / 960** (fijados a mano, sin Laptop). Redondeo: tokens a rejilla (paso 2 por debajo de 12, 4 de 12 a 31, 8 desde 32: 56→40, 20→12), tamaños de letra a entero por debajo de 24 y a paso 4 desde 24 (40→28), y el resto de cifras al px entero. En código, 1 unidad = `--u` (1px en Mobile, 2/3 px desde 512). | 3, 4 |
| D12 | Ilustraciones | **Todas en HTML/CSS** (`src/components/art`), con los tokens de `Artwork · *` como variables `--art-*`. Las únicas imágenes son las fotos de Matías. Sustituye a la parte de D7 que decía "se exportan como imagen". | 4.4 |
| D13 | Figma a tamaño real (2026-11-30) | Figma pasa a ser la fuente de verdad con **valores reales en px**, 1:1 con el CSS. `Layout` tiene 4 modos que son los breakpoints: Desktop ≥ 960 · Tablet L 768–959 · Tablet 512–767 · Mobile < 512 (Laptop desaparece). El tamaño y el interlineado de los estilos de texto son variables de `Layout` y cambian por modo. Estilos de texto reducidos a Display XL/LG/MD, Heading H1–H4 (con Italic), Title, Body XL/LG/MD, Label y Eyebrow. **Sustituye a D9, D10 (parte de escala) y D11**: no hay escala ni redondeo en código, `--u` = 1px. Los componentes solo se adaptan por tokens de modo, nunca con escalas propias. | 3, 4, 10, 11 |
| D14 | Cards "Releasing Dec 2026" por modo (2026-12-01) | La fila de cards upcoming de la home va **por modo, no por wrap**: 1 columna por debajo de Desktop y 2 desde Desktop (≥ 960). El layout interior de la card ya cambia por modo (Tablet L: texto e imagen en fila; Desktop: apilado), y un wrap con mínimo (antes 401) partía a 2 columnas hacia 868 px y dejaba la imagen aplastada entre 868 y 959. Sustituye a esa fila de la tabla §10.4. | 10.4 |
| D15 | Valores responsive: token o componente (2026-12-01) | Matiza D13 ("solo por tokens de modo"). **Token de modo (`Layout`)** cuando el valor marca el ritmo de la página o lo comparten componentes no relacionados (márgenes, gaps, paddings de contenedor). **Valor de componente por breakpoint** cuando es anatomía interna de un componente: solo pasos de la escala, definidos solo en el archivo del componente y listados en su comentario de cabecera; en Figma son las variantes por breakpoint del componente. **Promoción:** si un segundo componente no relacionado necesita el mismo conjunto, pasa a token semántico (decisión de Matías). Nunca en el sitio de uso. Primer caso: `HeroHeader` (eyebrow → H1 20 · 16 · 16 · 12). | 3.4, 4.3 |
| D16 | Artworks en tres capas (2026-12-01) | Cada artwork (ilustraciones y ventanas de UI) es independiente y tiene tres capas, cada una por breakpoint con números de Tailwind en bruto (fuera del sistema de diseño): **caja** (alto del panel), **inset** (colocación y anclaje `start`/`center`/`end`, nunca escalado) y **arte** (`scale`). La escala va siempre **respecto al tamaño nativo** del dibujo de Desktop, nunca respecto al breakpoint anterior: escala = ancho en el artboard / ancho nativo. Es mobile-first: un breakpoint omitido hereda el de abajo. Se implementa con CSS `zoom` (`ArtScale`). Ventanas de UI: 0.75 en Mobile y 1 desde Tablet. Sustituye a la prohibición de escalar ventanas del brief (§14.1.9). | 14.1 |
| D8 | Texto del mapa | "*Remote* long before it was **the standard.**" (ya corregido en Figma) | 4 |

---

## 2. Stack

| Pieza | Elección |
|---|---|
| Framework | Astro 7, salida estática |
| Lenguaje | TypeScript, modo `strict` |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`), tokens propios y paleta por defecto desactivada |
| Componentes | Componentes `.astro` propios. Sin React, sin shadcn y sin framework de islas. |
| Interactividad | `<script>` de Astro en TypeScript |
| Formulario | Un único endpoint en el servidor (`@astrojs/vercel`). El resto del sitio se prerenderiza. |
| Fuentes | Newsreader, Inter y JetBrains Mono, servidas desde el propio sitio (Fontsource) |
| Imágenes | `astro:assets` |
| Catálogo de componentes | Página `/lab` dentro del propio sitio |
| Hosting | Vercel |
| Gestor de paquetes | npm |
| Comprobación visual | Playwright con el Chrome instalado (`scripts/screens.mjs`) |

---

## 3. Breakpoints y modelo de layout

### 3.1 Breakpoints

El CSS es mobile-first. Los prefijos de Tailwind se llaman igual que los modos de `Layout` en Figma:

| Modo (D13) | Artboard de Figma | Navegador | Prefijo |
|---|---|---|---|
| Mobile · < 512 | 390 | < 512 | (base) |
| Tablet · 512–767 | 512 | 512–767 | `tablet:` |
| Tablet L · 768–959 | 768 | 768–959 | `tablet-l:` |
| Desktop · ≥ 960 | Home 1327 · Centiment 1440 | ≥ 960 | `desktop:` |

Los breakpoints por defecto de Tailwind (`sm`, `md`…) están eliminados.

### 3.2 Dos mecanismos, con reglas distintas

1. **Cambios de estructura → breakpoint (D4).** Cambiar el número de columnas, pasar de horizontal a apilado o cambiar de variante de componente se hace con media query y nada más.
2. **Reorganización dentro de un breakpoint → wrap por ancho mínimo.** Las filas que el brief define con mínimos (métricas, cards "Releasing", tipos de pregunta, pills de país) usan `flex-wrap` o `grid` con `minmax()` y los mínimos del brief (10.4). Por ejemplo, las métricas van 4 en fila a 1439 y en 2 × 2 a 1024 sin ninguna media query.
3. **Parejas.** Las filas que no pueden dejar huérfanos se agrupan en parejas en el HTML, igual que en Figma (`Pair 1`, `Pair 2`…).

### 3.3 La regla de 2560

Las cajas ocupan todo el ancho. El contenido va dentro de `Container1920`, con `width: 100%`, `max-width: var(--size-container-max)` y `margin-inline: auto`. Nunca se usa padding calculado (14.1.4 del brief de diseño).

---

## 4. Tokens en código

### 4.1 Archivos

```
src/styles/
├─ tokens/
│  ├─ primitives.css   # Portfolio · Primitives  → --p-*   (privados)
│  ├─ semantic.css     # Portfolio · Tokens      → @theme de Tailwind
│  ├─ accent.css       # Accent                  → [data-accent="…"]
│  └─ layout.css       # Layout                  → variables por media query
└─ global.css          # importa Tailwind y los tokens; estilos base
```

### 4.2 Reglas que el código impone

- **Los primitivos no se pueden usar en la UI (14.1.1).** Viven como `--p-neutral-950`, `--p-blue-500`… y **no** se registran en el `@theme`. Por tanto no existe ninguna clase de Tailwind que los use.
- **Solo hay tokens semánticos.** El `@theme` empieza con `--color-*: initial;`, `--spacing-*: initial;` y similares, y luego registra solo los tokens del brief: `bg-surface`, `text-primary`, `rounded-box`, `p-gap`, etc. Un valor que no sea token no tiene clase.
- **Correspondencia de nombres:** `bg/surface` → `--color-bg-surface` → clase `bg-bg-surface`. El prefijo exacto se decide al montar el `@theme`, con la condición de que cada nombre se pueda trazar 1:1 hasta Figma.

### 4.3 Layout y Accent

- **`Layout`:** variables CSS (`--space-page-margin`, `--radius-box`…) con su valor de Mobile en `:root`, redefinidas en cada media query. Los componentes nunca eligen el modo (8.2.7).
- **Valores de componente (D15):** la anatomía interna de un componente puede cambiar por breakpoint con pasos de la escala (`gap-12 tablet:gap-16 desktop:gap-20`), solo dentro del archivo del componente. Lo que comparten varios componentes es token de `Layout`.
- **`Accent`:** `<html data-accent="blue">`. Cada modo redefine `--accent` y `--accent-tint`. El valor por defecto es `blue`.
- **Pendiente (12.4 del brief):** si `text/accent-display` y compañía pasan a ser alias de `accent`. Técnicamente no cambia nada: es una línea en `semantic.css`.

### 4.4 Ilustraciones (D7, D12)

- Cada ilustración es un componente HTML/CSS en `src/components/art` (reglas en su README). Logos e iconos, SVG en línea.
- Los tokens de `Artwork · *` (incluidos `showcase/*` y `browser/*`) están en `design/tokens.json` → `artwork` y salen como variables `--art-*` y utilidades `art-type-*`. **No** se registran en el `@theme`, así que no chocan con nombres del sitio como `bg/accent`.

### 4.5 Unidades (D13)

- Figma está en px reales: `design/tokens.json` guarda los valores tal cual y el generador no escala ni redondea. `code.breakpoints` fija 512/768/960.
- `--spacing: var(--u)` con `--u` = 1px: las clases numéricas (`h-400`, `gap-12`) son px de Figma. En CSS propio: `calc(var(--u) * N)`; en valores arbitrarios de Tailwind: `--spacing(N)`. Nunca `px` sueltos.
- `scripts/postcss-round-u.mjs` sigue envolviendo `calc(var(--spacing|--u) * N)` en `round(…, var(--u-round))` con `--u-round` = 0,01px (sin efecto visible); los valores de hasta 1,5 px no bajan de 1px.
- Los estilos de texto definen `--t-<estilo>-size` y `-lh` en cada bloque de modo, así que `type-*` cambia solo con el breakpoint.

---

## 5. Estructura de carpetas

```
src/
├─ assets/
│  └─ photos/         # fotos de Matt (las únicas imágenes)
├─ components/
│  ├─ art/            # ilustraciones en HTML/CSS (D12)
│  ├─ layout/         # Section, Box, Container1920, TextBlock
│  ├─ ui/             # Button, Pill, BlockLabel, ColorTab, TimeZone, MetricCard, FactCard…
│  └─ sections/       # Nav, Hero, SelectedWork, MapCard, LetsTalk, Footer, secciones del case study
├─ content/           # datos de los case studies (content collections)
├─ layouts/
│  └─ BaseLayout.astro
├─ pages/
│  ├─ index.astro
│  ├─ work/centiment.astro   # PENDIENTE: slug definitivo
│  ├─ lab.astro
│  ├─ 404.astro
│  └─ api/contact.ts         # endpoint del formulario (no prerenderizado)
├─ scripts/           # lógica TS: accent, timezone, lets-talk
└─ styles/
docs/
├─ mpitters-design-brief.md
├─ tech-brief.md
└─ spec.md            # siguiente paso
```

---

## 6. Componentes base del layout

Son la parte más importante, porque todo lo demás se apoya en ellos. Reproducen el anidado de la sección 10.1 del brief de diseño.

| Componente | Responsabilidad |
|---|---|
| `Section` | Padding lateral `--space-page-margin`, sin padding vertical. La separación entre secciones (`--space-gap`) la pone el layout padre. |
| `Box` | Fondo y radio (`radius/box`). Sin padding. Admite `surface="gray"`, `surface="outline"` (borde punteado) y esquinas rectas bajo un `BlockLabel` con `Placement=Corner`. |
| `Container1920` | `max-width` (o `container-max-half` en la variante `half`), padding `--space-gap` y centrado. En Mobile no aplica (14.2.2). |
| `TextBlock` | Padding lateral `--space-header-padding`. |

---

## 7. Interactividad

| Pieza | Implementación | Pendiente del brief |
|---|---|---|
| Selector de color | Script que cambia `data-accent` en `<html>`. Se hace como un grupo de radio buttons accesible. | Si se recuerda entre visitas (`localStorage`) |
| Time zone | Script que calcula la diferencia con `Intl` en el cliente. Sin servidor. | Cómo detectar el país del visitante para la bandera, el caso sin datos y las medias horas |
| Let's talk | Inputs en línea con `contenteditable` o `input` con ancho automático. Validación en el cliente, envío por `fetch` a `/api/contact` y estados según la sección 6.1 del brief. | Destino, errores, botón de envío en móvil, fin de semana y zona horaria de referencia |

La página funciona sin JavaScript: sin JS, el selector queda en azul, el time zone muestra el estado `Same` o se oculta, y el formulario necesita JS. **PENDIENTE:** decidir si el formulario tiene una alternativa sin JS (por ejemplo un enlace `mailto:`).

---

## 8. Contenido

- **Case study de Centiment:** una página `.astro` que compone los componentes de sección, porque el diseño es muy específico. Sus **textos y datos** están en `src/data/centiment.ts` (tipado), separados de los componentes, así que cambiar textos no obliga a tocar la maquetación.
- **Teasers:** colección `work` (`src/content/work/*.json`, esquema en `src/content.config.ts`). Añadir Social Radar y Appical a la home es rellenar datos.
- **Teasers de la home:** salen de la misma collection, con un campo `status: 'published' | 'upcoming' | 'hidden'`. Social Radar y Appical estuvieron en `hidden` del 2026-12-28 al 2026-12-30; desde el 2026-12-30 Social Radar está en `published` y Appical abre la lista Selected work (la home lleva cuatro cards: Survey builder, Social Radar, Collaboration y Design system).

---

## 9. Página `/lab`

Muestra los tokens (color, tipografía, radios y espaciado por breakpoint) y cada componente de `ui/` y `layout/` con todas sus variantes y estados, incluidos los 8 estados de Let's talk. No aparece en el sitemap y lleva `noindex`. **PENDIENTE:** si se publica o solo existe en desarrollo.

---

## 10. Calidad

- TypeScript `strict`, y props tipadas en cada componente. Las variantes se definen como uniones (`'dark' | 'light' | 'disabled'`).
- Accesibilidad: foco visible, `alt` en todas las imágenes, el selector de color como radio group y los estados del formulario anunciados con `aria-live`.
- Rendimiento: sitio estático, imágenes optimizadas por `astro:assets` y fuentes con `font-display: swap`.

---

## 11. Pendientes técnicos (además de los del brief de diseño)

1. Dominio definitivo y su configuración en Vercel.
2. Envío del formulario: Resend (decidido 2026-12-01, `src/pages/api/contact.ts`). De `web@mpitters.com` a `me@mpitters.com`. Falta en Vercel: `RESEND_API_KEY`.
3. SEO: metadatos e imagen OG hechos (2026-12-01; Figma página "OG images", PNG en `public/og/`). Falta `sitemap.xml`.
4. Favicon.
5. Página 404: no está diseñada.
6. Analítica: sí o no, y cuál.
