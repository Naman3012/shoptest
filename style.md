# LAYERNORTH® — Style Guide

Design system for the LAYERNORTH 3D-printed objects ecommerce site.

---

## 1. Brand

- **Name:** LAYERNORTH (always uppercase in display contexts: `LAYERNORTH`)
- **Legal-ish suffix in titles:** `LAYERNORTH®`
- **Positioning:** made to order, one-of-one, recycled filament, Berlin, zero waste
- **Voice:** short, confident, lowercase tech-speak in body copy, ALL CAPS for display headings, no fluff

## 2. Colors

Defined in `:root` on every page:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f7f5ef` | Page background (warm paper) |
| `--panel` | `#ffffff` | Cards, forms, drawer |
| `--ink` | `#14130f` | Text, borders, outlines |
| `--muted` | `#6f6a5c` | Secondary text |
| `--yellow` | `#ffd21f` | Announcement bar, buttons, highlights |
| `--pink` | `#ff2ea6` | Accent, active states, shadows |
| `--cyan` | `#31e1ff` | Secondary accent (links hover, stats) |
| `--yellow-ink` | `#b98a00` | Yellow text on light bg (`em` in titles) |
| `--pink-ink` | `#e0208a` | Pink text on light bg |
| `--cyan-ink` | `#0aa0c9` | Cyan text on light bg |
| `--border` | `3px solid var(--ink)` | The standard chunky border |

Rules:
- Yellow is a **fill** color on light backgrounds; when text needs to read as yellow, use `--yellow-ink`.
- Pink is for **emphasis + hard shadows** (`box-shadow: 4px 4px 0 var(--pink)`).
- Text on dark/black must never use ink colors — black backgrounds use raw yellow/pink fills.

## 3. Typography

- **Display:** `--display: "Archivo Black", "Arial Black", sans-serif` — all headings, buttons, stamps, numerals
- **Body/mono:** `--mono: "IBM Plex Mono", "Consolas", monospace` — everything else
- Loaded via Google Fonts on every page.
- Headings: `text-transform: uppercase`, tight `line-height` (~1), display font.
- Emphasis inside headings: `<em>` colored `--yellow-ink` (sometimes `.pink` / `.cyan`).
- Body copy: small (`~.66–.78rem`), `letter-spacing` ~`.16–.22em`, `text-transform: uppercase` for labels.

## 4. Layout Shell (shared by every page)

All pages follow this vertical structure:

1. **Announcement bar** `.ann` — yellow strip, small caps: `FREE SHIPPING OVER $50 CAD ✦ PRINTED IN 48H ✦ RECYCLED FILAMENT — SHOP NOW` (links to `shop.html`)
2. **Sticky header** `header > .header-in`
   - Burger `#burger` (mobile only, ≤800px)
   - Logo `.logo` (two squares `—yellow + pink` + `LAYERNORTH`)
   - `.nav-links` — Shop · Best sellers · About · Support · Contact; active page gets `.on` (pink underline); hover yellow
   - `.header-search` — `#searchInput`, Enter forwards to `shop.html?q=…` (hidden ≤1000px)
   - `.cart-btn` — yellow, pink hard shadow, `#cartCount` bubble
3. **Marquee** `.strips` — scrolling display-font band, 3 alternating accent colors, duplicated content for seamless loop
4. **`.section`** — `max-width: 1400px`, `margin: 0 auto`, `padding: 80px 26px`
5. **Footer** — 5-column `.footer-grid` (brand + Shop / Lab / Support / Contact) + `.footer-bottom`
6. **Drawer + overlay + toast** — slide-in cart `#drawer`, dark `.overlay`, yellow `.toast`

Responsive:
- ≤1000px: header search hidden
- ≤800px: nav collapses behind burger
- ≤900px: 4-col grids → 2 cols
- ≤540–640px: grids → 1 col, footer 2 cols

## 5. Headings (`.sec-head` pattern)

```html
<div class="sec-head">
  <div>
    <p class="sec-label">Section label</p>
    <h2 class="sec-title">Title with <em>accent</em></h2>
  </div>
  <a class="sec-link" href="...">View all →</a>
</div>
```

- `.sec-label` — small mono, pink, wrapped in `[ ]` brackets (brackets yellow)
- `.sec-title` — display font, `clamp(1.9rem, 4.2vw, 3rem)`, uppercase
- `.sec-link` — optional right-aligned link

## 6. Components

### Buttons
- **Cart / CTA:** yellow fill, 3px ink border, mono caps, hard shadow `4–5px 4–5px 0 var(--pink)`; hover: translate(2px,2px) + shadow shrinks
- **Send/checkout:** same, hover flips to pink fill + white text

### Cards (`.card`, `.info`, `.val`, `.member`, `.side-box`)
- White `--panel` fill, 3px ink border, no radius
- Hover: lift + slight rotate (`translateY(-5px) rotate(-.6deg)`)

### Chips / tags (shop filter chips)
- Bordered mono caps; active chip: yellow fill

### Stamps / badges
- Small rotated pink chips (`.stamp`) with white text, e.g. product codes `LN-001`, `BEST SELLER`

### Accordion (FAQ)
- `<details>` rows; open: yellow highlight, ✦ rotates 45°; one-open behavior enforced in JS

### Forms
- Inputs: 2px ink border on `--bg`; focus border `--cyan-ink`; error: pink border + `#fff0f8` bg + `.err` class
- Labels: tiny mono caps, muted

### Product grid
- `#grid` (shop) / `#bestRow` (home) — responsive `repeat(auto-fill, minmax(...))`, `.card` with image, name, code, price, add-to-cart

### Mosaic (about)
- 4-col grid, `grid-auto-rows: 190px`, `gap: 14px`
- Tile spans: `.t1` 2×2, `.t3` 1×2, `.t5` 2×1, `.t2` 1×1, `.words` 2×1
- **Must tile exactly** — tile counts/spans must fill a whole number of rows (24 cells), or holes appear

### Marquee band (`.strips`)
- `display: inline-flex`, `animation: scrollX 22s linear infinite`, content duplicated once

## 7. Animation & Motion

- **Reveal:** `[data-reveal]` starts `opacity: 0; translateY(26px)`; `.is-visible` animates in `~.7s cubic-bezier(.16,1,.3,1)`; stagger via `--d` custom property
- **Hardened reveal JS (`observe()`)** — required on every page:
  1. Instantly reveal elements already in viewport at load
  2. IntersectionObserver with `isIntersecting || intersectionRatio > 0`
  3. 500ms `setInterval` watchdog that force-reveals in-viewport elements (prevents "empty page" bugs)
- **Cart count bump:** spring `cubic-bezier(.34,1.56,.64,1)` scale pop
- **Toast:** slides up from bottom, auto-hides ~2.4s

## 8. Cart (shared behavior)

- Storage key: `pw_cart2l` (localStorage; supports both array and `{id:qty}` shapes)
- Items filtered on load: `typeof i.id==='number' && PRODUCTS.some(p => p.id === i.id)` (drops legacy/unknown items)
- Product lookups by numeric id via helper `findP()`; helpers `iName/iImg/iPrice/iCode/iOpts` handle both numeric and legacy string-id items
- Drawer: qty +/−, remove, subtotal, checkout link; empty state art included
- Product codes now use **`LN-`** prefix (e.g. `LN-001`)

## 9. Catalog data (`products.js`)

- `PRODUCTS` array, 96 objects: `{ id, name, price, code, cat, badge?, img }`
- Badges: 84 none, 8 `BEST SELLER`, 1 `SET OF 3`, 1 `SET OF 2`, 2 `SET OF 5`
- Categories (chips on shop.html): e.g. `gear`, `planters`, `vases`, `wall` (driven by `cat` values)
- Shop page supports URL params: `?cat=` (pre-selects chip), `?q=` (pre-fills search)

## 10. Pages

| File | Purpose | Notes |
|---|---|---|
| `index4-light.html` | Home | hero, trust bar, categories tiles, best sellers (`renderBest()`), reviews, why-us, no catalog section |
| `shop.html` | Full catalog | chips + sort + `#prodCount` counter, `?cat=`/`?q=` |
| `about.html` | The lab | mosaic, stats, timeline, values, crew, manifesto band |
| `faq.html` | Support | accordion groups 01–03, sticky side box |
| `contact.html` | Contact | info grid, CSS gridmap, form validation, side boxes |
| `product.html` | Product detail | reads `?id=` from URL |
| `checkout.html` | Checkout | order summary, address + payment validation, `ORDER #LN-XXXXX` |

## 11. Dos & Don'ts

- Do keep 3px ink borders everywhere — they ARE the style
- Do use hard offset shadows (no blur) for interactive pop
- Do use `--d` stagger delays on reveal elements
- Don't add border-radius (0 radius everywhere)
- Don't use ink colors as text fills on yellow/black backgrounds
- Don't break the mosaic math (tiles must tile evenly)
- Don't ship a page without the hardened `observe()` + watchdog
