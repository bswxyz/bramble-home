<!-- parable:beautified -->
<div align="center">

<h1>Bramble</h1>

<p><strong>Plant-care DTC — morphing blobs + botanical draw-on + a quiz.</strong></p>

<p>
  <a href="https://bswxyz.github.io/bramble-home/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-8b5cf6?style=flat-square&labelColor=1a1a1a"></a>
  <img alt="Family" src="https://img.shields.io/badge/family-Parable-ec4899?style=flat-square&labelColor=1a1a1a">
  <img alt="Stack" src="https://img.shields.io/badge/stack-Astro-f5a623?style=flat-square&labelColor=1a1a1a">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square&labelColor=1a1a1a"></a>
</p>

<p>
  <a href="https://bswxyz.github.io/bramble-home/"><b>Live demo</b></a>
  &nbsp;·&nbsp;
  <a href="https://bswxyz.github.io/bramble-home/guide/">Build notes</a>
  &nbsp;·&nbsp;
  <a href="https://parable-three.vercel.app/templates">More templates</a>
</p>

<a href="https://bswxyz.github.io/bramble-home/">
  <img src=".github/preview.jpg" alt="Bramble — live preview" width="100%">
</a>

</div>

**Use this template** — copy the source into a new project:

```bash
npx degit bswxyz/bramble-home my-app
```



A home-goods & plant-care DTC brand that makes keeping plants alive feel easy and warm —
part of the [Parable 25 design showcase](https://parable-three.vercel.app).

---

## The concept

Plant commerce has a trust problem: people avoid buying plants because they've killed plants.
Bramble sells forgiveness. The headline is a pardon ("Plants that forgive you"), the six
plants are characters ("The Introvert", "The Diva") with the Latin demoted to mono small
type, every card carries an honest 1–5 dot score for light / water / effort, the badges are
blunt ("Thrives on neglect"), and the guarantee reads like a friend talking ("no photos of
the crime scene required"). A three-question quiz — light? attention? pets? — matches you to
a plant in twenty seconds, no email demanded.

The card and quiz patterns come from Mobbin research on shipped products: Greg's
plain-language care chips and first-plant-person microcopy, Little Amps Coffee's comparable
meter trio on every product card, Yellowbird's corner badge pills and filled-icon meters,
and Dollar Shave Club's confident quiz teaser.

## Design system

- **Palette (botanical):** `--bg:#efe6d6` warm ecru · `--fern:#35513a` deep green (all text
  accents — ~7:1 on ecru) · `--ink:#22281f` · `--leaf:#6f8f5f` (icons/dots/linework only) ·
  `--clay:#c58a5e` (decorative only) · `--dim:#5c6353` secondary text ·
  `--line:rgba(34,40,31,.12)`.
- **Type:** `DM Serif Display` (display + prices — the botanical voice) · `Work Sans` (body) ·
  `DM Mono` (care data, badges, kickers — the nursery-label voice).
- **Signature motion:** "gentle growth" easing `cubic-bezier(.26,1.25,.38,1)` with a soft
  overshoot, like a stem finding vertical; a damped companion curve for reveals; morphing
  blob masks; vines that draw themselves on scroll.
- **Why it fits:** the category is organic and unhurried, so nothing on the page is a
  rectangle if it can help it — image masks, backdrops, and the club band are all
  eight-value border-radius blobs, several breathing on 18–26s out-of-phase loops.

## Stack

- **[Astro 5](https://astro.build)**, fully static, zero client framework. The page is
  ~95% build-time HTML; the six plant cards and the six hidden quiz-result cards are the
  same `PlantCard.astro` component rendered twelve times at build, so the quiz ships with
  no client templating.
- One global stylesheet (tokens in `:root`), one vanilla TypeScript `<script>` (~130 lines:
  reveals, draw-ons, counters, quiz) bundled and inlined by Astro.
- Google Fonts with preconnect. One photograph; every other visual is hand-written SVG.

## Running it locally

```bash
git clone https://github.com/bswxyz/bramble-home
cd bramble-home
npm install
npm run dev        # dev server at localhost:4321/bramble-home
npm run build      # static build into ./docs
```

## Structure

```
astro.config.mjs            site/base/outDir (GitHub Pages project site)
public/assets/hero.jpg      the one photograph (pothos in warm window light)
src/styles/global.css       all styling — design tokens at the top
src/components/
  PlantIllo.astro           six stroke-only botanical illustrations
  PlantCard.astro           card: badge, illo, meters, price, pet tag
  ToolIllo.astro            four planter/tool illustrations
src/pages/index.astro       the page + all client behavior
src/pages/guide.astro       "how this was built" notes
docs/                       built output, served by GitHub Pages
```

## Demo vs. real — what a production version would need

This is an intentionally-scoped demo. What's **fictional/mocked** today:

- **The plants are fictional.** Names, Latin binomials (*Sansevieria taciturna* is a joke,
  not a species), prices, and care scores are invented for the design. A real store needs a
  real catalog with horticulturally accurate care data.
- **No commerce.** No cart, checkout, inventory, or payments — "Meet the plants" scrolls;
  it doesn't sell. A real version needs a commerce backend (Shopify/Stripe) and live-goods
  fulfillment (boxing, seasonal shipping holds, DOA claims flow).
- **The quiz is client-side scoring over six profiles.** Real matching would want a larger
  catalog, stock awareness, and follow-up capture — though a penalty function like this one
  is honestly most of the product.
- **The stats are invented** (48,214 plants shipped, 94% alive at one year) and the Care
  Club has no backend — no accounts, guides CMS, or reply inbox.
- **The hero photo is AI-generated**, not a product photograph of an actual SKU.

What's **real** and reusable as-is: the whole visual system, the care-meter card component,
the quiz interaction (keyboard-operable, `aria-pressed` chips, `aria-live` result), the
blob-morph and draw-on-vine techniques, and the full responsive / reduced-motion /
progressive-enhancement layer.

## License

[MIT](LICENSE). Design & build by **Parable**. The hero image is
AI-generated; the brand and all figures are fictional.
