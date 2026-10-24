# PLAN.md — VEGSOLIX EXPORTS website

Project already scaffolded with Next.js. This plan covers everything from aligning that project to launch.
Claude Code: read this whole file before any task, inspect the existing project first, and adapt paths to what already exists rather than re-scaffolding.

## 1. Project summary
Marketing + enquiry website for **VEGSOLIX EXPORTS LLP**, a Kerala-based exporter of fresh vegetables and fruits.
- Audience: UAE importers, wholesalers, international B2B buyers.
- Goal: build buyer trust and generate enquiries (quote form, WhatsApp, email, phone).
- Not e-commerce: no cart, prices or checkout.

### Business facts (store in `src/content/site.ts`, never hard-code in components)
- Name: VEGSOLIX EXPORTS LLP
- Address: 8/314A, Thalayolaparambu, Vaikom, Kottayam, Kerala – 686605, India
- Phone / WhatsApp: +91 7356723138 → `https://wa.me/917356723138`
- Email: vegsolixexports@gmail.com
- Headline: "Fresh Kerala Produce. Connecting Markets Worldwide."
- Pricing copy: "Quotations on request"
- Packing copy: "To be agreed with the buyer"

### Content rules (strict)
Do NOT invent or publish, unless the owner supplies and confirms it:
- Certifications/registrations (APEDA, FSSAI, ISO, GlobalG.A.P., IEC…)
- Supply capacities, volumes, MOQ, container counts
- Prices or price ranges
- Delivery/transit times, shipping or quality guarantees
- Client names/logos, testimonials, years in business, statistics

Where a section would need one of these, leave neutral copy and a `TODO(owner):` comment.
Copy style: plain, specific, active voice, sentence case, no hype ("world-class", "best", "guaranteed").

## 2. Technical approach
- Next.js App Router + TypeScript (strict), Tailwind CSS.
- Static export (`output: 'export'`, `images.unoptimized: true`); pre-optimise images to WebP.
- Fonts via `next/font`; icons via Lucide.
- Vitest for utility tests.
- No backend, database or CMS in Phases 1–2.
- Hosting: Vercel or Netlify.

### Conventions
- Server components by default; `"use client"` only for quote form, product tabs, mobile nav.
- **Brand is not final:** all colours, fonts, radii and spacing come from CSS variable tokens in `globals.css`. No raw hex in components. Changing the palette must require editing tokens only.
- Business copy lives in `src/content/*`; components render data.
- Every page exports `metadata` via a helper in `lib/seo.ts`.
- Accessibility floor: one `h1` per page, semantic landmarks, alt text, labelled form fields, visible focus, WCAG AA contrast, `prefers-reduced-motion` respected.
- Mobile-first; check at 360px, 768px, 1280px.

### Target structure
> Adapted to the existing project: there is **no `src/` folder** — `app/`, `components/`, `content/`, `lib/` sit at the repo root (`@/*` → `./*`). Read `src/x` below as `x`.
>
> Static export means `cacheComponents` / `partialPrefetching` stay off (Next.js rejects PPR in export mode). Read `?product=` in the quote form client-side (`useSearchParams` inside `<Suspense>`).
>
> Tokens: raw palette values live only in the `:root` "Palette" block of `app/globals.css`; components use semantic utilities (`bg-primary`, `text-heading`, `bg-surface`, `text-muted`, `border-border`, `rounded-card`, `font-heading`…). Tailwind's default colour palette is disabled.
```
src/
  app/
    layout.tsx
    page.tsx                    # Home
    about/page.tsx
    products/page.tsx
    products/[slug]/page.tsx    # Phase 2
    export-services/page.tsx
    request-a-quote/page.tsx
    contact/page.tsx
    not-found.tsx
    sitemap.ts, robots.ts       # Phase 2
  components/
    layout/    # Header, Footer, WhatsAppFab, Container
    ui/        # Button, Card, Input, Select, Tabs
    sections/  # Hero, ProductGrid, ProcessSteps, WhyUs, CtaBanner
  content/     # site.ts, nav.ts, products.ts, services.ts
  lib/         # whatsapp.ts, mailto.ts, seo.ts, cn.ts
public/
  brand/            # logo, favicon, og-image
  images/products/  # <slug>.webp
```

### Definition of done (every task)
1. `build`, `lint`, `test` pass.
2. No content-rule violations (scan diff for numbers, "certified", "guarantee", "%").
3. Responsive at 3 breakpoints; keyboard-navigable.
4. Checklist below updated.

## 3. Open decisions (owner to confirm)
| # | Decision | Default until confirmed |
|---|----------|-------------------------|
| D1 | Brand palette | Option A |
| D2 | Typefaces | Pairing 1 |
| D3 | Logo files (SVG + transparent PNG) | Text wordmark placeholder |
| D4 | Final product list, year-round vs seasonal | Sample list in §6 |
| D5 | Real photos (farm, sorting, packing) vs stock | Unsplash placeholders |
| D6 | Domain | Vercel/Netlify subdomain |
| D7 | Domain email | Gmail address |
| D8 | Certifications to display (only if held) | None shown |
| D9 | Quote delivery: WhatsApp-only or also form service | WhatsApp + mailto |

## 4. Design direction (suggestions)
Ground the look in the source: Vaikom sits on the Vembanad backwaters among banana, tapioca and coconut cultivation. Aim for fresh, grounded and businesslike, not a generic grocery template.

### Palettes (implement as tokens; pick one)
**Option A: Banana Leaf (recommended, closest to "green and white")**
| Token | Hex | Use |
|---|---|---|
| `--color-leaf` | `#2F6B3A` | Primary buttons, links |
| `--color-plantain` | `#173B22` | Header/footer, headings |
| `--color-shoot` | `#8DBF4A` | Highlights, icons |
| `--color-mango` | `#F2B134` | Sparing accent |
| `--color-paper` | `#FAFBF7` | Background |
| `--color-ink` | `#1C2420` | Body text |

**Option B: Backwater** — `#0E5A55` teal, `#5FA83B` leaf, `#C9A86A` coir, `#EEF4F1` mist, `#12201E` ink.
**Option C: Market Fresh** — `#1E7B3A` green, `#FFFFFF` white, `#EDF6EF` pale green, `#C8322B` chilli (tiny accents), `#1A1A1A` ink.

### Typography
- Pairing 1: Archivo (headings, semi-condensed) + Source Sans 3 (body).
- Pairing 2: Fraunces (headings) + Inter (body).
- Future Arabic: IBM Plex Sans Arabic or Noto Kufi Arabic.

### Layout principles
- Hero: full-bleed produce photo, left-aligned headline, two CTAs. No stat counters.
- One signature element: illustrative "Kerala → UAE" route line (no transit times).
- Photo-led product cards with Vegetables / Fruits tabs.
- 4-step process (real sequence): Enquiry → Quotation → Packing & order confirmation → Dispatch.
- Always-visible enquiry paths: header "Request a quote" + floating WhatsApp button.
- ~~Restraint: one bold element; no scroll animations on every section.~~ Updated by owner (2026-10-17): modern feel with smooth motion. Glass floating header, inset rounded panels with token-based gradient + grain, bento tiles, product-name ticker.
- Motion rules: page transitions via React `<ViewTransition>` (`components/layout/PageTransition.tsx`, wrap every page); subtle scroll reveal via the CSS `.reveal` class (scroll-driven, no JS); hover lift on cards. Everything must stay off under `prefers-reduced-motion` and degrade to instant in unsupported browsers. No animated counters/statistics.

```
HOME
+----------------------------------------------------------+
| LOGO  Home About Products Services Contact [Request quote]|
+----------------------------------------------------------+
| [ full-bleed produce photo ]                             |
|  Fresh Kerala Produce.                                   |
|  Connecting Markets Worldwide.                           |
|  [Request a quote] [Chat on WhatsApp]     ~Kerala→UAE~   |
+----------------------------------------------------------+
| Who we are (2 lines)          | photo                    |
+----------------------------------------------------------+
| Products [Vegetables|Fruits]  card card card card        |
+----------------------------------------------------------+
| How we work: 1 Enquiry 2 Quotation 3 Packing 4 Dispatch   |
+----------------------------------------------------------+
| Why work with us (4 short points, no claims)             |
+----------------------------------------------------------+
| CTA band → [Request a quote]                             |
+----------------------------------------------------------+
| Footer: contact, links, address                   (WA)   |
+----------------------------------------------------------+
```

## 5. Pages
| Route | Content |
|---|---|
| `/` | Hero, intro, featured products, process, why us, CTA band |
| `/about` | Background, sourcing approach (local farmers/suppliers, selection, careful handling), mission |
| `/products` | Tabs + grid; each card "Enquire" → `/request-a-quote?product=<slug>` |
| `/export-services` | Product sourcing, quality selection, packing discussions, enquiry handling; 4-step process |
| `/request-a-quote` | Form per §7 |
| `/contact` | Address, click-to-call, WhatsApp, mailto, Google Maps embed |
| `not-found` | Short message + enquiry links |

## 6. Data model
```ts
// src/content/products.ts
export type Product = {
  slug: string;
  name: string;
  category: "vegetable" | "fruit";
  short: string;          // one line, no claims
  description?: string;   // Phase 2 detail page
  image: string;          // /images/products/<slug>.webp
  imageAlt: string;
  availability?: string;  // TODO(owner): only if confirmed
};
```
Sample list (confirm D4):
- Vegetables: elephant foot yam, tapioca, raw banana (nendran), ginger, green chilli, drumstick, ash gourd, shallots
- Fruits: nendran banana, pineapple, jackfruit, mango, papaya, coconut

## 7. Quote form
Fields: company name*, contact person*, email*, phone/WhatsApp*, country*, product* (select, prefilled from `?product=`), quantity* (text + unit: kg / tonnes / cartons / containers), packing preference, destination port/city*, required date, notes.

Phase 1 behaviour:
1. Client-side validation with inline errors.
2. Primary "Send on WhatsApp": `lib/whatsapp.ts` builds formatted text → `wa.me/917356723138?text=…`.
3. Secondary "Send by email": `lib/mailto.ts` builds `mailto:` link.
4. Success state: "We'll reply with a quotation."
5. Unit tests: encoding, line breaks, empty optional fields.

Phase 3: server delivery (Formspree/Web3Forms, or serverless route + Resend if static export is dropped), honeypot field, auto-reply.

## 8. Checklist

### Phase 0 — Align existing project
- [x] Audit current setup (Next version, Tailwind version, TS strictness, lint); report gaps
- [x] Add static export config
- [x] Add Vitest, Prettier if missing
- [x] Tokens in `globals.css` (Option A) + fonts via `next/font` (Pairing 1)
- [x] Content files: `site.ts`, `nav.ts`, `products.ts`, `services.ts`
- [x] Utilities: `seo.ts`, `whatsapp.ts`, `mailto.ts`, `cn.ts` (+ tests)
- [x] Remove Next.js starter content

### Phase 1 — MVP pages
- [x] Header (with mobile menu), Footer, WhatsApp floating button
- [x] Home
- [x] About Us
- [x] Our Products
- [x] Export Services
- [x] Request a Quote
- [x] Contact Us
- [x] 404

### Phase 2 — Polish, SEO, launch
- [ ] Per-page metadata + Open Graph image
- [ ] `sitemap.ts`, `robots.ts`, canonical URLs
- [ ] JSON-LD `Organization`/`LocalBusiness` (address, phone, email only)
- [ ] Product detail pages `/products/[slug]`
- [ ] Privacy page
- [ ] Lighthouse mobile ≥ 90 on all scores
- [ ] Analytics (Plausible or GA4): quote submit, WhatsApp, email, phone clicks
- [ ] Deploy + custom domain

### Phase 3 — Growth
- [ ] Server-side quote delivery + auto-reply
- [ ] Arabic version with RTL (`/ar`)
- [ ] Real sourcing/packing photo gallery
- [ ] Downloadable product list PDF
- [ ] Certifications section (only after D8)
- [ ] Lightweight CMS if owner wants to edit products

## 9. Business suggestions (outside the site)
- Domain email for buyer trust instead of Gmail.
- WhatsApp Business with catalog and quick replies matching site product names.
- Google Business Profile for the Vaikom address.
- Collect real sorting/packing photos early.
- LinkedIn company page linked from the footer.

## 10. Prompts for Claude Code (one per session)

**Phase 0:**
> Read PLAN.md. Inspect the existing Next.js project and report what's already in place vs §2. Then complete Phase 0 without re-scaffolding. Show the token file and folder tree, then stop.

**Layout + Home:**
> Following PLAN.md, build the layout components and Home page per the §4 wireframe. Placeholder images with alt text. Respect content rules. Run build/lint/test, tick the checklist, stop.

**Remaining pages:**
> Build About, Products, Export Services and Contact per §5, then Request a Quote per §7 with tests. Stop after each page for review.

**Theme swap test:**
> Switch tokens to palette Option B without editing components. List and fix any component that didn't follow.

**Pre-launch audit:**
> Audit the site against PLAN.md content rules and accessibility floor. List violations with file paths, then fix them.
