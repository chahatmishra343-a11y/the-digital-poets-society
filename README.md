# The Digital Poets Society

A quiet, people-first online sanctuary for writers, poets and thinkers — designed as an ancient stone cave lit by one warm candle, slowly overgrown with climbing vines.

> A quiet cave for unhurried words. People first, trends second, always.

## Pages & sections

Single static page, `index.html`:

| # | Section | Anchor | What it holds |
|---|---------|--------|----------------|
| — | Header | `#top` | Brand mark (stone arch), anchor nav, mobile Menu panel |
| 1 | Hero | — | Title, tagline, soft amber **Enter the Cave** CTA (scrolls to Philosophy), slow cave-mouth animation, floating light motes |
| 2 | Philosophy · The Sanctuary | `#sanctuary` | Stone slab quote *"Belonging without having to perform belonging"*, prose on sharing / listening / leaving and returning without guilt, four tenets (i–iv) |
| 3 | The Spaces | `#spaces` | Four stone-framed cards: Poetry & Shayari · Quiet Listening Circles · Essays & Reflections · The Archive / Endless Folio |
| 4 | Founders & Motive | `#founder` | Chahat Mishra & Ayush Pandey — Founders & resident listeners; illustrated seated-reader portrait; "The motive" note |
| 5 | Invitation | `#invitation` | Warm invite, candle-lighting form (name, email, optional line), direct email link (`cipher.in.grey@gmail.com`) |
| — | Footer | — | Vine-accented top border, tagline, "Wander" / "Rooms" link columns, closing verse (`Kept by Chahat & Ayush`) |

## Files


```

index.html             Markup + reusable inline SVG sprite (leaves, sprig, icons, arch)
css/style.css          All styling
js/main.js             Interactions (no dependencies)
images/grain.svg       Procedural film/parchment grain (CSS background)
images/stone.svg       Procedural stone texture (frame, slabs, cards)
favicon.svg            Arch + candle favicon

```

## Entry paths & hosting

- Local preview: open `index.html` (project root).
- Static hosting: ready for **GitHub Pages** directly from the repository root.

## Design system

- Palette: cave `#141514`, warm slate `#252724`, parchment `#EAE4D7`, moss `#4A5D46`, candlelit amber `#C49A6C`.
- Type: Cormorant Garamond (display / poetry), Spectral (body), Jost (small caps labels) via Google Fonts.
- Atmosphere: fixed stone band around the viewport with vine sprigs at four corners, grain + vignette overlay, amber scroll-progress thread, slow candle flicker on CTAs, scroll-reveal (IntersectionObserver), drifting motes, all gated by `prefers-reduced-motion`.

## Interactions (js/main.js)

1. Header condenses on scroll; progress bar; back-to-top appears after the hero.
2. Mobile nav (≤860px) with Escape-to-close and outside-link close.
3. Scroll reveal for `.reveal` elements.
4. Floating motes generated in JS (disabled with reduced motion).
5. Active nav link highlighting.
6. Invitation form: client-side validation + confirmation panel (currently targets `POST tables/invitations` from the original Genspark sandbox; can be wired to a static form service like Formspree or Web3Forms later).

## Remaining work / next steps

- Connect the **"Leave a candle lit"** form to a free static form backend (e.g., Formspree or Web3Forms) so submissions are emailed directly to `cipher.in.grey@gmail.com`.
- Optional content additions: real archive entries, listening-circle schedule, founder photograph.
- Add an Open Graph share image (`og:image`) for social previews.
