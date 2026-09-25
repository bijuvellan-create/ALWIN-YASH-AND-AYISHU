# ALWIN YASH AND EYSHU — Ladies Only Dresses

A complete, responsive, static e-commerce front end for **ALWIN YASH AND EYSHU**
(**LADIES ONLY DRESSES**) — an elegant ladies-only fashion boutique.

Premium editorial layout, warm ivory / cream / beige palette, serif display
typography, generous whitespace and subtle motion — built entirely with
**HTML5, CSS3 and vanilla JavaScript**. No frameworks, no build step, no server.

---

## 1. Project description

| | |
|---|---|
| **Brand** | ALWIN YASH AND EYSHU |
| **Subtitle** | LADIES ONLY DRESSES |
| **Type** | Static e-commerce front end (single page) |
| **Currency** | Indian Rupee (₹) |
| **Hosting** | GitHub → Vercel (automatic deploys) |

### Features included

- Announcement bar, sticky responsive header, desktop nav + mobile drawer menu
- Large two-column editorial hero with image hover zoom
- Shop by Category (6 categories, click to filter products)
- Curated Looks lookbook (5 styled looks)
- New Arrivals horizontal product rail
- Shop All grid with category filter chips
- Customer Favorites (4 editorial cards)
- Seasonal Edit promotional banner (20% Off)
- Service benefits strip (shipping, returns, payments, care)
- About + contact block
- Multi-column footer with newsletter sign-up
- **Product quick-view modal** — sizes, colours, quantity, rating, add to bag/wishlist
- **Cart drawer** — quantity + / −, remove, subtotal, shipping rule, total, localStorage persistence
- **Wishlist drawer** — localStorage persistence, add all to bag
- **Search overlay** — matches product name, category, description and colour
- Toasts, keyboard support (Esc closes, focus returns), ARIA labels, visible focus rings
- Lazy-loaded images, `prefers-reduced-motion` support, SEO metadata, JSON-LD, `robots.txt`, `sitemap.xml`

---

## 2. Technology used

- **HTML5** — semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`)
- **CSS3** — custom properties, Grid, Flexbox, media queries, transitions, `:focus-visible`
- **Vanilla JavaScript** — ES5-safe syntax, no libraries
- **Google Fonts** — Playfair Display (display serif) + DM Sans (body sans),
  with full system-font fallbacks so the site works offline

Explicitly **not** used: React, Next.js, Angular, Vue, Bootstrap, Tailwind,
jQuery, PHP, WordPress.

---

## 3. Folder structure

```text
alwin-yash-eyshu/
│
├── index.html              # all markup, SEO metadata, JSON-LD
├── css/
│   └── style.css           # design tokens, layout, components, responsive rules
├── js/
│   └── script.js           # product data + all interactions
├── assets/
│   ├── images/
│   │   ├── hero.jpg
│   │   ├── promo-spring.jpg
│   │   ├── about-studio.jpg
│   │   ├── look-*.jpg
│   │   ├── category-*.jpg
│   │   └── products/
│   │       ├── dress-01.jpg … dress-06.jpg
│   │       ├── kurti-01.jpg … kurti-03.jpg
│   │       ├── top-01.jpg, top-02.jpg
│   │       ├── jacket-01.jpg, jacket-02.jpg
│   │       ├── bag-01.jpg … bag-03.jpg
│   │       └── acc-01.jpg, acc-02.jpg
│   └── icons/
│       ├── instagram.svg
│       ├── facebook.svg
│       ├── youtube.svg
│       └── pinterest.svg
│
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
└── .gitignore
```

> All images are **locally generated neutral placeholders** so nothing is broken
> out of the box. Replace them with your real photography — keep the file names
> and nothing else needs to change.

---

## 4. How to run locally

You do not need Node.js, a build tool or a server.

**Option A — open directly**

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

**Option B — small local server (recommended, matches production)**

```bash
# Python (any recent version)
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

Open the browser DevTools console: there should be **no errors**.

---

## 5. How to replace the images

1. Drop your real photos into `assets/images/` and `assets/images/products/`.
2. Either **keep the existing file names** (easiest — no code changes), or
   rename the files and update the matching path.

| What | Where the path lives |
|---|---|
| Hero | `index.html` → `.hero__media img` |
| Category tiles | `index.html` → each `category-card__media img` |
| Lookbook tiles | `index.html` → each `look-card__media img` |
| Seasonal banner | `index.html` → `.promo__media img` |
| About image | `index.html` → `.about__media img` |
| Product photos | `js/script.js` → the `products` array, `image:` field |

Recommended sizes (keep the `width` / `height` attributes in sync so nothing
shifts while loading):

- Hero: 1100 × 1400
- Category / look / product: 4:5 portrait (e.g. 800 × 1000)
- Promo banner: 1200 × 1500

Compress photos before uploading (aim for under ~200 KB each) — the whole site
should stay under a few megabytes.

---

## 6. How to modify products

All product content lives in one array at the top of `js/script.js`:

```js
var products = [
  {
    id: 1,
    name: "Floral Midi Dress",
    category: "Dresses",              // must match a filter chip
    price: 1999,
    oldPrice: 2499,                   // optional — shows struck through
    image: "assets/images/products/dress-01.jpg",
    rating: 5,
    reviews: 124,
    badge: "New",                     // optional small label
    isNew: true,                      // shows in New Arrivals rail
    isFavorite: false,                // shows in Customer Favorites
    colors: [{ name: "Ivory", hex: "#f2e9dc" }],
    description: "Full product copy shown in the quick-view modal."
  }
  // …
];
```

Rules to keep it working:

- `id` must be **unique**.
- `category` must exactly match one of the chips in the `.filters` block in
  `index.html` (or the card will never appear when filtered).
- Add a new chip in `index.html` for a brand-new category.
- `isNew: true` → New Arrivals rail (5 cards show; delete a row to show more).
- `isFavorite: true` → Customer Favorites (first 4 show).

Other editable settings at the top of the same file:

```js
var CONFIG = {
  currency: "₹",
  freeShippingOver: 1500,
  shippingFee: 99,
  maxQty: 10,
  storageKeys: { cart: "ayes_cart", wishlist: "ayes_wishlist" }
};
```

### Colours / typography

All design tokens are CSS variables at the top of `css/style.css`:

```css
:root {
  --cream: #f5f0e8;
  --ivory: #faf8f3;
  --beige: #e7ded1;
  --taupe: #b8aa9a;
  --olive: #7b8570;
  --dark:  #24231f;
  --white: #ffffff;
  --border:#ddd6ca;
}
```

Change these values and the whole site re-themes.

---

## 7. Placeholders to replace before going live

| Where | Placeholder |
|---|---|
| `index.html` → `<link rel="canonical">` | `https://YOUR_DOMAIN_PLACEHOLDER.com/` |
| `index.html` → Open Graph / Twitter URLs | `https://YOUR_DOMAIN_PLACEHOLDER.com/` |
| `index.html` → JSON-LD `url` / `image` | `https://YOUR_DOMAIN_PLACEHOLDER.com/` |
| `index.html` → JSON-LD `telephone` | `+91 XXXXX XXXXX` |
| `robots.txt` + `sitemap.xml` | `https://YOUR_DOMAIN_PLACEHOLDER.com/` |
| About section phone | `+91 XXXXX XXXXX` |
| About section email | `hello@example.com` |
| About section location | Kerala, India |
| Footer social links | `#` — point to your real profiles |

Search for `YOUR_DOMAIN_PLACEHOLDER`, `hello@example.com` and `XXXXX` in
`index.html` to find every one.

> **Payments:** checkout intentionally shows
> *"Checkout functionality will be connected to the payment gateway in the
> production version."* Nothing is charged and no payment is processed.
> Connect a real gateway (Razorpay / Stripe / PayU) before selling.

---

## 8. GitHub workflow

```text
Local Computer
      ↓
HTML / CSS / JavaScript
      ↓
Git
      ↓
GitHub Repository
      ↓
Vercel
      ↓
Live Website
```

First push:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Every later update:

```bash
git add .
git commit -m "Describe your change"
git push
```

```text
Edit Website
     ↓
git add .
     ↓
git commit
     ↓
git push
     ↓
GitHub
     ↓
Automatic Vercel Deployment
```

---

## 9. Deploy to Vercel

1. **Create a GitHub repository** and push the project as shown above.
2. **Sign in** at [vercel.com](https://vercel.com) (GitHub login is quickest).
3. Click **Add New → Project** and **Import** your repository.
4. Vercel detects a static site automatically — framework preset **Other**,
   build command empty, output directory `.` (the defaults are already correct).
5. Click **Deploy**. The site is live in seconds at `https://your-project.vercel.app`.
6. Attach your own domain under **Settings → Domains**.
7. Every future `git push` to `main` triggers a fresh deployment automatically.

No `vercel.json` is needed — the project is plain static HTML/CSS/JS.

---

## 10. Browser support & accessibility

- Chrome, Edge, Firefox, Safari (current and previous versions)
- Keyboard: `Tab` to move, `Esc` to close any panel, focus returns to the
  trigger on close, visible focus rings everywhere
- Screen readers: `aria-label` on every icon-only button, `aria-pressed` on
  toggles, `aria-live` on the toast and search status
- `prefers-reduced-motion: reduce` disables animation
- Tested widths: 1440, 1280, 1024, 768, 480, 390, 375, 320 — no horizontal
  scrolling at any of them

---

## 11. Browser testing checklist

| Area | Check |
|---|---|
| Navigation | Desktop links, mobile drawer, Esc / outside-click close, smooth scroll |
| Products | Grid renders, filter chips, search overlay, quick-view modal, size/colour choice |
| Cart | Add, +/− quantity, remove, subtotal, free-shipping rule, total, survives refresh |
| Wishlist | Heart toggles, drawer lists items, add-all-to-bag, survives refresh |
| Responsive | 1440 / 1280 / 1024 / 768 / 480 / 390 / 375 / 320 |
| Technical | No console errors, no broken images, no horizontal scroll |

---

© 2026 ALWIN YASH AND EYSHU. All rights reserved.
