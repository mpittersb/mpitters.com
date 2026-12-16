# Single work pages — handoff for Claude Code

Everything here is already decided. Build it; don't redesign it. If something in this doc and the Figma file disagree, Figma wins for visuals and the lab (`lab-reference.html`) wins for behaviour.

## What to build

Five "single work" pages for the El Patio projects, all from one template:

| Work | Data key | Route |
|---|---|---|
| Sofar Ocean | `sofar` | `/work/sofar-ocean` |
| SurveyHoney | `surveyhoney` | `/work/surveyhoney` |
| Ebertech | `ebertech` | `/work/ebertech` |
| Finsweet Scrollbar | `finsweet` | `/work/finsweet-scrollbar` |
| Centiment (web) | `centiment` | `/work/centiment-web` (`/work/centiment` is already the case study) |

Page order, top to bottom: **Nav → Intro → Slider → Next work → Let's talk → Footer**. Reuse `PageLayout`, `Section`, `Box`, `Container1920`, `FactCard`, `TextLink`, `Button`, `LetsTalk`, `Footer`, `Nav` and the tokens in `src/styles/tokens.generated.css`. Match the construction of `src/pages/work/centiment.astro`.

## Files in this package

- `encaje-export.json`: every decision from the lab. It has three parts:
  - `categories`: values shared by each category, for desktop and mobile.
  - `images`: per work, the pieces in order. Each piece has `keys` (one or more images), `cap` (the label), `cat` (the category), `hidden`, and its own values for `desktop` and `mobile`.
  - `hero`: the facts for each work.
- `lab-reference.html`: the working prototype. It is the behaviour reference for:
  - the rendering rule of each category: the `stageInner()` function;
  - the slider, thumbs, arrows and keyboard;
  - the overlay scrollbar;
  - the label animation when the piece changes;
  - the strip minimap and drag scroll.

  Port that logic. **Ignore** the parts that only exist for the lab: the inspector, drag-and-drop reorder, hide toggles, Export, localStorage and the width slider.
- `images-map.json`: image key → path inside the zip (plus the original size for raster images). It lists 152 images: every image used by a visible piece, plus the background images.

## Sources

- **Images:** `~/Downloads/elpatio-creaciones-completo.zip`. These are the El Patio originals at the best quality that exists. Copy the ones in `images-map.json` to `src/assets/works/<work>/<key>.<ext>` and render them through `astro:assets` (`<Image>`/`<Picture>`). SVGs go in as-is.
- **Figma:** file `6UyU7uJY2GH9uU2fCqLLts`, page **Single work** (`613:5718`). Use the Figma MCP (`get_design_context`) on these nodes:
  - Artboards:
    - Desktop ≥ 960: `613:5719`
    - Tablet L 768–959: `613:6661`
    - Tablet 512–767: `613:7603`
    - Mobile < 512: `613:8544`
  - New or changed components (page Components):
    - **Work thumb** `614:728`: State Default/Selected; Size Large 124×94 or Small 88×68. Selected has a 2px ring 3px away. Default sits at 50% opacity.
    - **Work item** `599:2364`: new `Surface` property (Raised/Surface) and a new `Show number` boolean. On the home it uses Surface=Raised. With Surface=Surface the item *is* the grey box (`bg/surface` + `radius/box`) and its thumb is `bg/surface-raised`. This component isn't in the repo yet. Build it from Figma.
    - **Fact card** `251:4347`: two new variants.
      - `Value=Link`: no label. The value is the link in the Eyebrow (mono) style with `text/accent`, plus an inline ↗ that wraps with the text.
      - `Value=List`: one item per line in the Meta style with `text/secondary`, 6px between lines.
    - **Tab label** `181:2298`: used for the stage's label (bottom-left) and counter (top-right). Use Surface=Surface, Placement=Corner. Known Figma bug: in the Top-right variant the text isn't bound to the Label property. Ignore that in code.
  - The Figma artboards show image slots in grey. The real images come from the zip.

## Intro (hero)

- Clone the Intro construction from the Centiment case study. There is no eyebrow and no description.
- **h1** = the work name followed by a full stop, in one plain style: no italic, no accent colour. Example: "Sofar Ocean."
- **Fact cards** come from `hero[work]` in the export:
  - Normalise the keys to Title Case: Client, Year, Type, Role, Link.
  - **Role** uses `Value=List`. Split it on line breaks.
  - **Link** uses `Value=Link`. Its text is "View {Client} site ↗" and it opens in a new tab.
  - Every other fact uses `Value=Text`.
- **Fact grid:** 4 columns at Desktop and Tablet L, 2 columns at Tablet, 1 column at Mobile. With fewer than 4 facts, it uses fewer columns.
- **Links:** Sofar Ocean has none in the export. Use `https://www.sofarocean.com`. For Ebertech, use the value in the export as-is.

## Slider

The slider is a grey box (`bg/surface`, `radius/box`) with a `Container1920` inside.

- **Desktop ≥ 960:**
  - Layout: a thumbs rail on the left, 136px wide, with the stage on the right.
  - Box height: 810px, but never taller than 90vh and never shorter than 560px.
  - Rail: vertical list of Work thumbs (Large). The scroller's padding is 6 1 48 1, and the bottom of the rail fades out.
  - Arrows: Button "Icon only", centred under the rail.
- **Below 960 (Tablet L, Tablet, Mobile):**
  - The stage is on top, 540px high.
  - Under it, a horizontal strip of Work thumbs (Small): padding 6 40 12 1, gap 12, fading out on the right.
  - The arrows are right-aligned under the strip.
- **Stage:** `radius/card`, `overflow: hidden`, with the piece's background colour. The Tab label sits in two corners:
  - bottom-left: the piece's label (`cap`);
  - top-right: the counter `NN / NN`, which counts only visible pieces.
- **Label animation:** as in the lab. When the piece changes, the label tab animates its width.
- **Interaction:**
  - Clicking a thumb selects it and scrolls the rail so the selected thumb is centred, with a smooth scroll.
  - The arrow buttons and the ← → keys move through the pieces and wrap around.
- **Overlay scrollbar** for the thumbs rail and for any stage that scrolls:
  - It is hidden by default and shows only while scrolling, then fades out after 0.9s.
  - It is 3px wide, 4px from the edge, and can be dragged.
  - It never shows on mobile.
- **Which values to use:** the export's `desktop` values from 768px up, and its `mobile` values below 768px. The mobile-only behaviours in the lab (stacking in `phones` and `gallery`, no scrollbar) apply wherever the `mobile` values are used.
- **Hidden pieces:** skip every piece with `hidden: true`. Keep the export's order.
- **Background images (`bgimg`):** they cover the whole stage, behind the piece.

### Categories

Port these from `stageInner()` in the lab. Shared values come from `categories[cat]` and piece values from `images[...]`.

- **fill** (Llenar): `object-fit: cover`, with focus `fx`/`fy` and `zoom`.
- **center** (Centrar):
  - `over: fit`: the image fits inside `size`% of the stage. `valign` can be center, top (flush to the top edge) or bottom (flush to the bottom edge).
  - `over: scroll`: the image is `size`% wide, the same margin on all sides, and the whole stage scrolls vertically.
  - `shadow`: uses `shadow/float`.
- **phones** (Pantallas):
  - The image height is `h`% of the stage height. The width only limits it when the images don't fit.
  - `valign` can be center, top, bottom or `stagger`. Stagger means the left image sits flush to the bottom, the right one flush to the top, and they alternate if there are more.
  - Images render in **reverse key order**.
  - On mobile, multiple images stack vertically, and `h` is the height of the whole stack.
- **grid:** `cols` columns. Each piece is `size`% of its cell.
- **gallery** (Galería a sangre):
  - Pieces sit in one row at the same height, `h`%. The middle one is centred and the side ones are cut off by the edges of the stage.
  - On mobile with more than one piece, they stack vertically instead. Each piece is `w`% wide, and the first and last are cut off at the top and bottom edges.
- **strip** (Tira panorámica): the image is `h`% of the stage height, with a left margin of `left`%. It scrolls horizontally and has a minimap, both as in the lab.

## Next work

- **Order:** sofar → surveyhoney → ebertech → finsweet → centiment → back to sofar.
- **Desktop and Tablet L:** a Work item, Row, Surface=Surface, is the box itself. There is no wrapper card. Number = "Next", Name = the next work, Type = its type.
- **Tablet and Mobile:** reuse the home's tablet "Selected work" grey box.
  - It has a 2-column grid.
  - Left column: the header "Next selected *work.*", in the same style as "Selected *work.*" on the home.
  - Right column: a Work item, Card, Surface=Raised, with `Show number` off.
- **Covers:** Work item covers must be PNG or SVG with transparent backgrounds. The colour behind the cover comes from the variant. Matt will provide the final covers.

## Home: also update it to match Figma

The home in Figma changed and the repo doesn't have those changes yet. Update `src/pages/index.astro` and its sections so they match the Figma home artboards:

- **The "releasing" boxes** (Social Radar, Appical): their current Figma design (`WorkCardUpcoming`).
- **The featured case study card** (Centiment): its current Figma design (`WorkCardFeatured`).
- **The new "Selected work" list:** a grey box with the 5 El Patio works as **Work item** (`599:2364`).
  - Desktop and Tablet L (≥ 768): Row variant, one item under another.
  - Tablet and Mobile (< 768): Card variant in a 2-column grid, with the "N projects / Selected *work.*" header in the first cell.
  - Each item links to its single work page.

Compare each Figma artboard with the current code and implement the differences. Don't change anything Figma doesn't show.

## Figma links (reference)

File: https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters

| What | Link |
|---|---|
| Single work · Desktop | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=613-5719 |
| Single work · Tablet L | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=613-6661 |
| Single work · Tablet | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=613-7603 |
| Single work · Mobile | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=613-8544 |
| Home · Desktop | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=352-7243 |
| Home · Tablet L | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=381-32846 |
| Home · Tablet | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=352-7512 |
| Home · Mobile | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=361-7690 |
| Work thumb | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=614-728 |
| Work item | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=599-2364 |
| Fact card | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=251-4347 |
| Tab label | https://www.figma.com/design/6UyU7uJY2GH9uU2fCqLLts/mpitters?node-id=181-2298 |

## Done when

- The 5 pages build, and the home matches its 4 Figma artboards.
- Each one looks like the Figma artboards at 390, 512, 768 and 1318 widths.
- Every piece renders as in the lab at those widths.
- Arrows, keyboard, thumbs, scroll and the label animation all work.
