# mpitters.com: spec

Inventario de lo construido, de dónde sale en Figma y qué falta. Complementa a [mpitters-design-brief.md](mpitters-design-brief.md) (qué y con qué reglas) y [tech-brief.md](tech-brief.md) (cómo).

**Estado a 2026-11-30 (v4, D13):** Figma está a tamaño real y es la fuente de verdad. `Layout` tiene 4 modos que son los breakpoints del código (Desktop ≥ 960 · Tablet L 768–959 · Tablet 512–767 · Mobile < 512) y la tipografía cambia por modo. Sin escala en código. Artboards: Home 352:7243 / 381:32846 / 352:7512 / 361:7690; Centiment 368:14396 / 367:23118 / 368:17255 / 368:20078. Ilustraciones en HTML/CSS (D12). Fotos de Figma en `design/figma/snapshots/2026-11-29` (v1) y `2026-11-29b` (v2).

---

## 1. Cómo se trabaja con este repo

1. **Tokens:** se editan en `design/tokens.json` (nunca en el CSS generado) y se regeneran con `npm run tokens`. `npm run build` los regenera solo.
2. **Cambios en Figma:** antes de cada sesión se vuelven a leer las variables y la estructura de Figma y se comparan con `design/tokens.json` y con `design/figma/snapshots/<fecha>/` (copias locales, fuera de git). Cada diferencia se aplica o se anota aquí.
3. **Spec por componente:** antes de tocar un componente se relee su nodo de Figma (columna "Nodo" de la sección 3).
4. **Comprobación visual:** con el servidor arrancado, `node scripts/screens.mjs` hace capturas de cada página en los anchos de los artboards y en el último píxel antes de cada breakpoint (1920, 1440, 1439, 1280, 1279, 1024, 1023, 768, 767 y 390) e informa de scroll horizontal. Desde D13 los anchos son los de los artboards y el último píxel de cada modo: 1920, 1440, 1327, 960/959, 768/767, 512/511 y 390.

---

## 2. Páginas

| Ruta | Archivo | Estado |
|---|---|---|
| `/` | `src/pages/index.astro` | Montada |
| `/web-design` | `src/pages/web-design.astro` | Landing para ofertas de web design (Matías, 2026-12-30), sin artboard en Figma. Textos y enlaces en `src/data/web-design.ts`. Usa `Hero`, `WorkCardFeatured` y `Experience` con props opcionales; componentes propios: `WebShowcase` (miniaturas originales de El Patio, `src/assets/works/thumbs`) y `HowIWork` (layout `WayCards`, el mismo de "How I work with AI"). Cierra con `MapCard`, como la home (2027-01-01). CV propio: `public/Matias-Pitters-CV-Web-Design.pdf`. Aprobada por Matías (2026-12-31). Se enlaza desde Experience en la home; `/work` redirige aquí |
| `/case-studies/centiment` | `src/pages/case-studies/centiment.astro` | Montada. Case studies viven en `/case-studies` |
| `/case-studies/centiment-collaboration` · `/case-studies/centiment-survey-builder` · `/case-studies/centiment-design-system` | `src/pages/case-studies/centiment-*.astro` | Montadas en código, sin artboard en Figma. Textos en `src/data/centiment-cases.ts`. **PENDIENTE:** resultados tras el lanzamiento. Formato de lectura en todos los casos (`Story*`, aprobado por Matías 2026-12-30): titulares en Display/MD, sin cursiva ni eyebrow, que cuentan la historia solos; cuerpo en Body/XL sobre la página y caja solo para el dibujo, la lista o la interacción |
| `/case-studies/social-radar` · `/case-studies/appical` | `src/pages/case-studies/{social-radar,appical}.astro` | Montadas en código, sin artboard en Figma. Un solo tema por caso (Matías, 2026-12-30): user research (encuesta y rediseño del listado) · sistema que lleva el equipo del cliente. El caso del pipeline de IA se conserva aparte en `/case-studies/social-radar-ai`. Textos en `src/data/{social-radar,social-radar-ai,appical}-case.ts`. **PENDIENTE:** cifras de Appical tras el lanzamiento |
| `/work/sofar-ocean` · `/work/surveyhoney` · `/work/ebertech` · `/work/finsweet-scrollbar` · `/work/centiment` | `src/pages/work/[slug].astro` | Montadas (Single work 613:5719 / 613:6661 / 613:7603 / 613:8544; `docs/single-work-handoff`). Datos en `src/data/works.ts` + `src/data/works/encaje.json`. |
| `/lab` | `src/pages/lab.astro` | Montada (`noindex`). **PENDIENTE:** publicar o solo dev |
| `/404` | `src/pages/404.astro` | Provisional: no está diseñada |
| `/api/contact` | `src/pages/api/contact.ts` | Valida y registra. **PENDIENTE:** servicio de envío |

---

## 3. Componentes

### 3.1 Layout (`src/components/layout`)

| Componente | Regla del brief | Notas |
|---|---|---|
| `Section` | §9.2.2 | Padding lateral `page-margin`, sin padding vertical |
| `Box` | §10.1, §10.2, §10.3 | `surface`: `gray` u `outline`; `flat`: esquinas rectas bajo un `BlockLabel` en esquina |
| `Container1920` | §10.1, §13.5 | `max-w` 1808 (o 894 con `half`), `p-gap`, centrado |
| `TextBlock` | §9.2.4 | `px-header-padding` |

### 3.2 UI (`src/components/ui`)

| Componente | Nodo de Figma | Estado / notas |
|---|---|---|
| `Headline` | — | Estilo base (Mobile) + `tablet`/`tabletL`/`laptop`/`desktop`. Usa `<em>` para la itálica de acento |
| `AccentText` | — | Convierte `*…*` en `<em>` |
| `Button` | CTA · View case study, Email me | Variant: `primary`, `secondary` · Estado: `disabled` (prop booleano, vale para cualquier variante) · Layout: `compactBelowMd` (D5) · `type="submit"` |
| `InfoPill` | Pill · Product designer / Let's talk / LinkedIn | Padding y gap con `space/pill-*` (D10) |
| `RemotePill` | Pill · Remote | Banderas superpuestas y "+N" |
| `Chip` | Pill · \<país\> + pills de tools de Centiment | Un solo componente (bandera o logo). Anatomía de componente (D15): padding 4 · 12 · 4, gap 8 (antes 4, 2026-12-01), pasos de la escala fijos (no `space/pill-*`). Texto `type-chip` (13 en los 4 modos), icono 24, logo 12 (2026-12-01). Variantes: con sombra `shadow/chip` (por defecto: mapa y lista de países de Home) y sin sombra `shadow={false}` (tools del hero de Centiment, 2026-12-01). Sombra **PENDIENTE** en Figma como estilo |
| `MetricGrid` | Fila de Metric cards | Home y Centiment: wrap en Mobile, 2 × 2 en Tablet / Tablet L, 4 en Desktop, gap 12 |
| `Flag` | Flag | Bandera recortada en círculo |
| `BlockLabel` | Block label (279:5439 y familia) | `edge` top/bottom · `align` start/end/inset · `alignTablet` · `insetSide` · `outline`. Radio negativo con CSS (`concave`). Inset: se coloca sola a `radius/box + radius/card` del borde (2026-12-01) |
| `concave` (utilidad CSS) | Concave corner 467:693 | Esquina de radio negativo de `BlockLabel` y `ColorTab`. En Figma: `Center` (dónde cae el centro de la curva) × `Style` (Raised / Surface / Outline / Dashed); tamaño, radio y grosor = `radius/card` (2026-12-01). Sustituye a las piezas `Corner · *` / `Radius` dibujadas a mano |
| `ColorTab` | Color tab 225:3831 | Radio group accesible; horizontal e inset desde Tablet, vertical en esquina en Mobile |
| `TimeZone` | Time zone 199:3567 | Cálculo en el cliente con `Intl`. Ver pendientes en §5 |
| `MetricCard` | Metric card 30:2419 | — |
| `FactCard` | Fact card 251:4347 | Slot `media` para logo o bandera. Value=Text (`value`), List (`list`: Meta, text/secondary, 6 entre líneas) y Link (`link`: sin label, Eyebrow text/accent con ↗ en línea, pestaña nueva) |
| `WorkItem` | Work item 599:2364 | `variant` row/card · `surface` raised/surface · `showNumber`. Todo el item es el enlace; la flecha es decorativa (`Button iconOnly decorative`) |
| `WorkThumb` | Work thumb 614:728 | Large 124×94 (rail, Desktop) · Small 88×68 (tira, < 960). Seleccionada = `aria-current`, anillo 2 a 3 de distancia (outline) |
| `Button` | CTA · Icon only 228:3820 | Añadidos `iconOnly`, `icon="arrow-left"` y `decorative` |
| `Tag` | Tag 269:4267 | Tipos de pregunta y leyenda de Figma |
| `SectionHeader` | Section header 264:4230 / 264:4235 | — |
| `HeroHeader` | Hero 352:6334 (Text) · Centiment intro 368:14398 | Eyebrow + H1 + subtítulo. Espacios por breakpoint en el componente (D15): eyebrow → H1 20 · 16 · 16 · 12, H1 → subtítulo 16 · 16 · 16 · 12. `size` lg/xl, `tone` subtle/tertiary (**PENDIENTE** unificar) |
| `ToolStack` | Stack | `muted` para los case studies futuros |
| `TextLink` | Text link 554:722 | Eyebrow + ↗ 12; `tone` default / on-color; sin `href` = desactivado |

### 3.3 Secciones (`src/components/sections`)

| Componente | Nodo de Figma | Notas |
|---|---|---|
| `Nav` | Nav 352:7016 | — |
| `HowIWorkWithAI` | Sin nodo en Figma (**PENDIENTE**) | Home, después de los casos (2026-12-30). Cuatro formas de trabajar con IA (ideas de Matías), cada una con una prueba. Textos en `src/data/home.ts`. Layout en `WayCards` |
| `DesignEngineerStack` | Design engineer stack 492:2490 (solo Desktop; Tablet y Mobile **PENDIENTE** en Figma) | Home, después de How I work with AI (2027-01-01). Herramientas por paso: idea, diseño, código, deploy. Sustituye a los logos de las tarjetas de la home. Datos en `src/data/home.ts`. Herramientas y logos: los del CV de producto y los de sus propuestas |
| `Experience` | Sin nodo en Figma (**PENDIENTE**) | Home, después de How I work with AI (2026-12-30). Trayectoria del CV, CV en PDF (`public/Matias-Pitters-CV.pdf`) y email. Textos en `src/data/home.ts` |
| `Hero` | Hero 352:6334 (Desktop / Tablet / Mobile) | Interpolación Mobile 390→640 con `clamp()` y unidades de contenedor |
| `WorkCardFeatured` | Work card · Centiment 352:7249 | Horizontal solo ≥1440 (D4) |
| `WorkCardUpcoming` | Work card · Social Radar / Appical 352:7299 / 352:7324 | Solo texto (2026-12-16): fila meta (nombre + Releasing) y titular. `half` solo cuando van 2 por fila |
| `CaseStudies` · `WorkCardCompact` | Sin nodo en Figma (**PENDIENTE**) | Home como landing de producto (2026-12-30): tres casos en grande y dos compactos (`size` en la colección `work`). Appical, Selected work y Webflow salen de la home y pasan a la landing de web design |
| `SelectedWork` | Selected work | Lee la colección `work`; añade `WorkList` con los 5 trabajos de El Patio |
| `WorkList` | Work card · Selected work 600:2507 / 600:2612 / 600:2716 / 600:2834 | Filas (Work item Row) desde Tablet L; grid de 2 con la cabecera en la primera celda por debajo |
| `NextWork` | Next work 615:768 / 617:3638 | Row Surface=Surface desde Tablet L; `WorkList` (grid, sin número) por debajo |
| `WorkSlider` (`src/components/work`) | Slider 615:663 / 619:950 / 615:1548 | Rail vertical ≥ 960, tira horizontal por debajo. Piezas: `PieceArt` (port de `stageInner()` del lab). Comportamiento: `src/scripts/work-slider.ts` |
| `MapCard` | Map card 352:7346 | Puntos del mapa como máscara SVG coloreada con tokens |
| `WebflowCard` | Webflow 502:2088 · 566:2061 · 566:2084 · 566:2107 | Box `brand-webflow`; Awards y The System = `MetricCard`; enlaces con `TextLink` |
| `LetsTalk` | Let's talk 352:5527 | Estados en `data-state` (`src/scripts/lets-talk.ts`) |
| `Footer` | Footer 251:3965 | En fila desde Tablet L; apilado y centrado en Tablet y Mobile |

### 3.4 Case study (`src/components/case-study`)

| Componente | Uso |
|---|---|
| `ArtPanel` | Ilustración centrada y recortada, con `BlockLabel` opcional y degradado inferior |
| `ThreeUpCard` | Cards de 3 columnas: verticales en Desktop, horizontales (texto 30 % · arte) en Tablet y Tablet L, apiladas en Mobile |
| `WindowCard` | Ventanas de UI de 1104: ancladas con `window-inset` y centradas por encima de `window-slot` |
| `StoryIntro` · `StoryChapter` · `StoryList` · `StoryNext` | Estructura de los casos a fondo (formato de lectura): intro con 3 datos, capítulos, listas cortas y enlaces a los otros casos. `MoreCases` queda solo en la página general de Centiment |
| `ViewInFigma` | Botón "View in Figma" al principio de cada caso (`Button icon="figma"`, 2027-01-02). Enlaza a la portada del caso en el archivo público "Matías Pitters · Case studies"; enlaces en `src/data/figma-links.ts` |
| `RoleRules` · `LogicRule` · `ApprovalChecks` | Pieza interactiva protagonista de cada caso (`src/scripts/case-interactions.ts`). `OptionPills`: radios en forma de pill |
| `PipelineRun` · `PageBuilder` | Pieza interactiva de Social Radar IA (elegir un post) y de Appical (elegir bloques) |
| `QuestionTypes` | Los 15 tipos de pregunta como `Tag` (también en `/case-studies/centiment`) |

---

## 4. Contenido y assets

- `src/content/work/*.json`: teasers de los case studies (colección `work`).
- `src/data/centiment.ts`: textos y datos del case study de Centiment, leídos de Figma.
- `src/lib/site.ts`: datos globales (LinkedIn, zona horaria, países, métricas).
- `src/components/art/`: ilustraciones en HTML/CSS (D12; reglas en su README). `src/assets/art/` solo guarda los SVG del mapa.
- `src/assets/{icons,logos,flags,photos}`: descargados de Figma. Los iconos usan `currentColor` para seguir los tokens.

---

## 5. Pendientes

### 5.1 Decisiones del brief que siguen abiertas
Siguen igual que en el brief de diseño: estados de error del formulario, mensaje del fin de semana, destino del envío, botón de envío en móvil, detección del país del visitante, si el acento se recuerda entre visitas, si `text/accent-display` sigue al acento, filas de 3 columnas en Laptop (14.9), diagrama de proceso en Laptop/Tablet (14.3.1), hover y animaciones, URL de LinkedIn, destino de "Available", fechas del footer y cifra de empresas.

### 5.2 Valores supuestos en código
- `shadow/float` y `shadow/chip`: no hay estilos de efecto en Figma; salen del brief (§10.3.5) y del diseño.
- Texto del formulario Let's talk (44/34 px): sin estilo de texto en Figma; definido dentro del componente.
- Ya **no** son supuestos (confirmados en Figma): `Heading/LG` (−1.4 / −1), `Title/LG` (600), `Label/MD` (400, no 600), `space/header-padding` en Laptop (32).

### 5.3 Incoherencias de Figma detectadas al construir
**Resueltas en Figma (v3):** etiquetas "Releasing" (ahora arriba a la derecha en todos los breakpoints; código actualizado), artboards de Centiment 390 y 1023 (Ways of working ya horizontales). En Centiment, Laptop (1280) es igual que Desktop: las filas de 3 columnas pasan a 3 columnas desde `laptop:`.

La pill "Product designer" va por debajo de la persona en todos los breakpoints, como en Figma (2026-11-30). La pill "Remote" de Mobile va anclada a la izquierda.

**Siguen abiertas:**
- Pills en Mobile (`InfoPill`, `RemotePill`): PENDIENTE. Matías está conectando en Figma todas las medidas a variables con modos (2026-11-30); cuando termine, se revisan contra Figma. No se usa escala propia por componente.
- En Tablet (512 en el navegador), la pill "Let's talk" sobresale del box por la izquierda y queda cortada, como en el artboard de 768.

**De la v1, siguen igual:**
- En Desktop la work card de Centiment reparte 684/604 y no mitad y mitad; en código va a mitades.

### 5.4 Técnico
- Los mapas (`map-dots.svg`, `map-highlighted.svg`) siguen siendo SVG usados como máscara CSS (son datos de forma, no imágenes raster).
- Foto del hero: el original pesa 14 MB. Astro la optimiza, pero conviene subir una versión más ligera.
- `map-dots.svg` pesa 1,5 MB: pasarla por SVGO.
- Metadatos SEO, imagen OG, `sitemap.xml` y favicon definitivo.
- Configurar el dominio en Vercel.
