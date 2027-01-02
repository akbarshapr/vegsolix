# PLAN.md — VEGSOLIX EXPORTS website

This plan takes the project from alignment to launch. Claude Code: read this whole file before any task, inspect the existing project first, and adapt what is already there instead of re-scaffolding.

> **Source of truth (since 2027-01-01):** the company profile and catalogue PDF. The owner keeps it at `docs/vegsolix-company-profile.pdf`, which is gitignored and must never be published. When the PDF and the site disagree, follow the PDF and record the change. Keep site facts the PDF doesn't mention, and list them in §3 for the owner to confirm.

## 1. Project summary
Marketing and enquiry website for **VEGSOLIX EXPORTS LLP**, a Kerala-based exporter of fresh vegetables, fruits and agricultural produce from South India.
- Audience: importers, wholesalers and distributors in the UAE and other international markets.
- Goal: build buyer trust and generate enquiries through the quote form, WhatsApp, email and phone.
- Not e-commerce: no cart, prices or checkout. The products a buyer picks form an *enquiry list*, so no shopping words or icons.

### Business facts (from the PDF; stored in `content/site.ts`, never hard-coded in components)
- Name: VEGSOLIX EXPORTS LLP ("Vegsolix Exports")
- Tagline: Fresh from South India
- Address: Cylon Kavala, Thalayolaparambu, Kottayam, Kerala, India. Use the PDF spelling; the PIN code is omitted until the owner confirms it.
- Phone: +91 73567 23138. WhatsApp is assumed to be the same number (launch blocker, §3).
- Email: vegsolixexports@gmail.com
- Background: own farms, and wholesale supply since 2004 (PDF).
- Catalogue: 18 products in 4 categories: Chillies & Roots (5), Everyday Vegetables (7), Fruits & More (5) and Seasonal Specials (1).
- Minimum order: "On request". Packing: "As per buyer's requirement". Availability windows are indicative.
- Order steps (PDF): enquiry → quotation → specifications → order and packing → dispatch and documents.

### Content rules (strict)
Do NOT invent or publish any of the following unless the PDF or the owner supplies it:
- Certifications or registrations (APEDA, FSSAI, ISO, GlobalG.A.P., IEC, GST…)
- Supply capacities, volumes, MOQ or container counts
- Prices or price ranges
- Delivery or transit times, ports, shipping terms, or shipping or quality guarantees
- Client names or logos, testimonials, statistics, office hours

Where a section would need one of these, leave neutral copy and a `TODO(owner):` comment.
Copy style: plain, specific, active voice, sentence case, no hype ("world-class", "best", "guaranteed"). Say "farm-direct supply" and "competitive prices", not "best prices".

## 2. Technical approach
- Next.js 16 App Router, TypeScript (strict), Tailwind CSS 4.
- Static export (`output: 'export'`, `images.unoptimized: true`). Photos are WebP, pre-optimised.
- Poppins through `next/font/google`, weights 400 and 500 only (self-hosted at build). Lucide icons.
- Vitest for the `lib/` logic.
- No backend, database, CMS, trackers or cookies. The enquiry list lives in `localStorage`.
- Site URL from one setting, `NEXT_PUBLIC_SITE_URL`. While it is unset, pages are `noindex`.
- Hosting: any static host. Security headers are set on the host (see `README.md`).

### Conventions
- Server components by default. `"use client"` only for `QuoteForm`, `QuoteFormWithParams`, `ProductBrowser`, `EnquiryButton`, `BottomBar`, `MobileNav` and `NavLink`.
- **Tokens only:** colours, radii and fonts come from CSS variables in `app/globals.css`. Raw hex values appear only in its Palette block. Tailwind's default palette is disabled.
- Business copy lives in `content/*`; components only render it.
- Every page exports `metadata` through `pageMetadata()` in `lib/seo.ts`.
- Accessibility (WCAG 2.2 AA): one `h1` per page, logical headings, landmarks, a skip link, labelled fields, visible focus, errors announced, touch targets of about 44 px, and `prefers-reduced-motion` respected.
- Mobile-first; check at 360, 390, 768, 1024 and 1440 px.

### Structure
There is **no `src/` folder**. `@/*` maps to `./*`.
```
app/
  layout.tsx, page.tsx            # Home
  products/  about/  how-to-order/  request-a-quote/  privacy/
  not-found.tsx
  sitemap.ts  robots.ts  manifest.ts   # force-static
components/
  layout/    # Header, MobileNav, NavLink, Footer, ContactList, Logo, SkipLink, Container
  ui/        # Button, TextLink, Field, SectionHeading, SeasonStrip, Photo
  sections/  # Hero, PageHeader, TrustPoints, CategoryCards, ProductCard, ProductBrowser,
             # WhyBuyers, OrderSteps, NoteBox, CtaPanel, Faq
  forms/     # QuoteForm, QuoteFormWithParams
  enquiry/   # EnquiryButton, BottomBar, announce
content/     # site.ts, products.ts, pages.ts, nav.ts
lib/         # quote, whatsapp, mailto, text, months, availability, product-search,
             # enquiry-list, seo, structured-data, cn (+ *.test.ts)
public/
  brand/            # logo.png (from the PDF), og-image.png, icons
  images/products/  # <slug>.webp, only the company's own photos
docs/               # the source PDF (gitignored, never published)
```

### Definition of done (every task)
1. `build`, `lint`, `typecheck` and `test` pass.
2. No content-rule violations. Scan the diff for numbers, "certified", "guarantee", "best" and "%".
3. Responsive at the breakpoints above; keyboard-navigable.
4. The checklist below is updated.

## 3. Open questions (owner to confirm)
| # | Question | Current default |
|---|----------|-----------------|
| Q1 | Is +91 73567 23138 also the WhatsApp number? **Launch blocker.** | Assumed yes |
| Q2 | Is "3 kg minimum" for ginger and shallots correct? | "On request" |
| Q3 | Spelling of "Cylon Kavala" and the PIN code | PDF spelling, no PIN |
| Q4 | The earlier site had "8/314A" and "Vaikom", and the PIN 686605. Are any of these still correct? | Not shown |
| Q5 | May the site say "best prices" (PDF wording)? | "Competitive prices" |
| Q6 | Which registrations may be shown (IEC, APEDA, FSSAI, GST…)? | None |
| Q7 | Should buyers be able to download the PDF catalogue? | Not published |
| Q8 | Air, sea or both, and which UAE entry points? | Buyer fills in destination |
| Q9 | Original logo (SVG or high-res PNG) and real product or farm photos? | Logo from the PDF; no photos |
| Q10 | Final domain and host? **Launch blocker.** | `NEXT_PUBLIC_SITE_URL` unset, `noindex` |
| Q11 | Product 17: "Kerala" or "South India" in its name? | PDF name |
| Q12 | When was the LLP founded (separately from wholesale since 2004)? | Not stated |
| Q13 | Domain email instead of Gmail? | Gmail |

## 4. Design direction
Follow the PDF so that the site and the catalogue clearly belong together: clean, trustworthy and fresh, with generous spacing, no heavy gradients and no decorative animation.

**Minimal style (2027-01-01).** Based on current B2B design references: calm layouts, generous white space, one typeface with a clear size scale, few colours used as accents, hairline dividers instead of filled boxes, and motion only as feedback.
- Navy type on white. Green is a small accent (eyebrow dots, the month strip, step numbers). Each page has one strong block of colour, the navy "Get in touch" panel.
- Headings in Poppins 500 with tight letter-spacing; body text 400 in grey. Pill-shaped buttons.
- Sections 64–96 px apart. Cards have a 1 px border, no shadow and no coloured header.
- Nothing repeats on a page: the contact details appear in the footer (and beside the quote form), not in the hero or the CTA panel.
- Form fields, filter chips and outline buttons use `line-strong` (`#7A889C`, 3.6:1) so their edges meet WCAG 1.4.11.

| Token | Hex | Use |
|---|---|---|
| navy | `#12315C` | Headings, main buttons, the CTA panel |
| blue | `#2B7BD0` | Rules and decoration only (4.33:1 on white) |
| blue-text | `#2770BD` | Links and small labels (AA 5.07:1) |
| green | `#3F9A3A` | Rules and decoration only (3.56:1 on white) |
| green-text | `#337D2F` | Green text and fills behind white text (AA 5.10:1) |
| grey | `#5B6675` | Body text (5.83:1) |
| pale blue / pale green | `#F2F6FB` / `#EAF5E8` | One section band per page; the "Please note" box |
| line-strong | `#7A889C` | Borders of form fields, chips and outline buttons (3.6:1) |

- Font: Poppins. Logo: the PDF copy on white (480 × 273 px, served scaled down to 320 × 182 px), never stretched or redrawn, and temporary until Q9.
- Product cards keep the catalogue's content and numbering: name with its catalogue number, description, then the min. order, packing and availability rows. A 12-month strip sits directly under the availability row, only when the months vary (a season or a peak), so the text above it is its key: solid green marks the months the text names, soft green the rest of a year-round product's months, grey months with no supply. Plain year-round products show no strip. The home page uses a compact card: name, one availability line with a calendar icon, and the enquiry button (no strip, no catalogue number).
- Cards work without photos. No stock or AI images presented as the company's own.
- Always-visible enquiry paths: "Request a quote" in the header, and a bottom bar on mobile (a WhatsApp button, or the enquiry list count and Continue) that never covers form controls.

```
HOME
+----------------------------------------------------------+
| LOGO   Products  About  How to order     [Request a quote]|
+----------------------------------------------------------+
| Fresh vegetables and fruits from South India for UAE      |
| buyers   [Request a quote] [View products]                |
| Since 2004 | Own farms | Farm-direct supply  (hairline row)|
+----------------------------------------------------------+
| What we export: 4 category cards → /products#<category>  |
+----------------------------------------------------------+
| A selection of our products: 6 compact cards (3 on phones)|
+----------------------------------------------------------+
| Why buyers work with us (4 PDF points)                   |
+----------------------------------------------------------+
| From enquiry to dispatch: 5 steps → /how-to-order        |
+----------------------------------------------------------+
| Get in touch (CTA panel) / Footer: contact, links        |
+----------------------------------------------------------+
```

## 5. Pages
| Route | Content |
|---|---|
| `/` | Hero, trust points, categories, featured products, why buyers, order steps, CTA |
| `/products` | All 18 products grouped by category, with search, category filters, a note that months are indicative and "Add to enquiry" on each card, plus the PDF's "Please note" |
| `/about` | Who the company is, own farms and wholesale background, what it exports, why buyers work with it |
| `/how-to-order` | The five PDF steps, FAQs built only from PDF statements, "Please note" |
| `/request-a-quote` | Quote form (§7), direct phone, WhatsApp and email, address and map link |
| `/privacy` | What the form does with data (the site sends and stores nothing on a server), the enquiry list in local storage, no cookies or trackers |
| `not-found` | Short message with links to products, the quote form and home |

`/contact` was merged into `/request-a-quote`. `/export-services` was replaced by `/how-to-order`, which follows the PDF's order steps.

## 6. Data model
See `content/products.ts`. Each `Product` has `slug`, `name`, optional `altName` and `searchTerms`, `category` (`CategoryId`), `description` (PDF text), `minOrder`, `packing`, `availability` (`year-round` with an optional peak, `seasonal` with a window that may cross the new year, or `ask`), optional `featured`, and an optional `image`. The catalogue number is the product's position in the list. `lib/products.test.ts` checks all 18 against the PDF.

## 7. Quote form
Fields: products (one or more rows: product, quantity, unit in kg, tonnes, cartons or containers), preferred packing, destination port or airport\*, country or city (default United Arab Emirates, editable), required date, name\*, company, phone, email, message (1,000 characters max). At least one product or a message is required.

Behaviour:
1. Products added on the Products page, or from `?product=<slug>`, are filled in.
2. "Send on WhatsApp" (`wa.me/<digits>?text=…`) and "Send by email" (`mailto:` with subject and body) are real links opened from the click. Both carry the same message, with empty fields left out (`lib/quote.ts`).
3. Errors appear beside each field and in a summary; focus moves to the first error, and typed values are kept.
4. "Copy message" and a preview for buyers without WhatsApp or an email app.
5. Never say "Enquiry sent". The buyer is told the message still has to be sent from their own app.
6. Tests: message format, encoding (line breaks, `&`, `#`, `+`, emoji, Arabic, lone surrogates), validation, limits, and month ranges across the new year.

Later: server delivery (Formspree or Web3Forms, or a serverless route if static export is dropped), honeypot field, auto-reply.

## 8. Checklist

### Phase 0: Align existing project
- [x] Audit the current setup; report gaps
- [x] Static export config
- [x] Vitest, Prettier
- [x] Tokens in `globals.css` + fonts via `next/font`
- [x] Content files
- [x] Utilities with tests
- [x] Remove Next.js starter content

### Phase 1: MVP pages
- [x] Header (with mobile menu), Footer, WhatsApp button
- [x] Home
- [x] About Us
- [x] Our Products
- [x] ~~Export Services~~ → replaced by How to order
- [x] Request a Quote
- [x] ~~Contact Us~~ → merged into Request a quote
- [x] 404

### Catalogue refresh: PDF alignment (2027-01-01)
- [x] Phase 1 audit against the PDF (gap table, owner questions)
- [x] Contact details and address from the PDF, in one place (`content/site.ts`)
- [x] 18 products, 4 categories, availability, min. order and packing from the PDF, with tests
- [x] PDF palette with AA text shades, Poppins, logo, favicon, icons and share image from the PDF
- [x] Products page: grouped cards, search, filters, availability strip, enquiry list
- [x] How to order page (PDF steps and FAQ); Privacy page
- [x] Quote form rebuilt per §7 (multi-product, WhatsApp, email, copy, no "sent" claim)
- [x] Removed unused components, content and CSS effects (marquee, route line, tabs, grain, page transitions)
- [x] `CONTENT-GUIDE.md` for the owner; README
- [ ] Production build with Turbopack, run outside the sandbox (`pnpm build`)
- [ ] Viewport checks (360, 390, 768, 1024, 1440), keyboard-only pass, axe, browser console
- [ ] Lighthouse mobile ≥ 95 on every page

### Minimal design refresh (2027-01-01)
- [x] Calmer tokens: hairline borders, `line-strong` for control edges (3:1), larger radii, pill buttons
- [x] Headings in Poppins 500; weight 700 no longer loaded
- [x] Home: hero without the duplicate contact panel and highlights; trust points as a hairline row; compact product cards; lighter steps and reasons
- [x] Inner pages: white page header, one section band, CTA panel without a repeated contact list, lighter FAQ, note box and quote aside
- [x] Screenshots at 1440 and 390 px (offline build, stand-in font) reviewed
- [x] Simpler availability: home cards show one text line (no strip, key or catalogue number); on Products the strip sits under the availability row, only for the 5 products with a season or peak, and needs no separate key
- [ ] Recheck with the real Poppins in `pnpm build` / `pnpm preview`

### Phase 2: Polish, SEO, launch
- [x] Per-page metadata and Open Graph image
- [x] `sitemap.ts`, `robots.ts`, `manifest.ts`, canonical URLs
- [x] JSON-LD `Organization` (name, address, phone, email only)
- [ ] ~~Product detail pages `/products/[slug]`~~: deferred, because the catalogue fits on one page. Revisit when photos and longer descriptions exist.
- [x] Privacy page
- [ ] ~~Analytics~~: dropped. No trackers or cookies unless the owner asks.
- [ ] Answer the launch blockers (§3 Q1, Q10)
- [ ] Deploy with the custom domain and `NEXT_PUBLIC_SITE_URL`, plus security headers on the host

### Phase 3: Growth
- [ ] Server-side quote delivery + auto-reply
- [ ] Arabic version with RTL (`/ar`)
- [ ] Real sourcing and packing photos (Q9)
- [ ] Downloadable catalogue PDF (only after Q7)
- [ ] Registrations section (only after Q6)
- [ ] Lightweight CMS if the owner wants to edit products

## 9. Business suggestions (outside the site)
- Domain email for buyer trust, instead of Gmail.
- WhatsApp Business with a catalogue and quick replies that match the site's product names.
- Google Business Profile for the Thalayolaparambu address.
- Collect real sorting and packing photos early.
- LinkedIn company page linked from the footer, once it exists.

## 10. Prompts for Claude Code (one per session)

**Theme swap test:**
> Change the Palette block in `app/globals.css` to a different palette without editing components. List and fix any component that didn't follow.

**Pre-launch audit:**
> Audit the site against PLAN.md content rules, the PDF and the accessibility floor. List violations with file paths, then fix them.

**Owner answers:**
> Apply the owner's answers to §3, update `content/*` and the tests, remove the matching `TODO(owner):` comments and tick the checklist.
