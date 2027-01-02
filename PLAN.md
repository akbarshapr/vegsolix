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
- Address: Thalayolaparambu, Kottayam, Kerala, India. The PDF starts with "Cylon Kavala"; the owner asked to drop it (2027-01-02). The PIN code is omitted until the owner confirms it.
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
- No backend, database, CMS, trackers or cookies. The enquiry list lives in `localStorage`; the quote form's draft lives in `sessionStorage` (one tab, gone when it closes).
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
             # WhyBuyers, OrderSteps, NoteBox, CtaPanel, Faq, ContactCard
  forms/     # QuoteForm, QuoteFormWithParams
  enquiry/   # EnquiryButton, BottomBar, announce
content/     # site.ts, products.ts, pages.ts, nav.ts
lib/         # quote, whatsapp, mailto, text, months, availability, product-search,
             # enquiry-list, seo, structured-data, cn (+ *.test.ts)
public/
  brand/            # logo.png (from the PDF), og-image.png, icons
  images/products/  # <slug>.webp; 17 temporary stock placeholders (docs/photo-credits.md)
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
| Q3 | The PIN code | No PIN ("Cylon Kavala" dropped at the owner's request, 2027-01-02) |
| Q4 | The earlier site had "8/314A" and "Vaikom", and the PIN 686605. Are any of these still correct? | Not shown |
| Q5 | May the site say "best prices" (PDF wording)? | "Competitive prices" |
| Q6 | Which registrations may be shown (IEC, APEDA, FSSAI, GST…)? | None |
| Q7 | Should buyers be able to download the PDF catalogue? | Not published |
| Q8 | Air, sea or both, and which UAE entry points? | Buyer fills in destination |
| Q9 | Original logo (SVG or high-res PNG) and real product or farm photos? | Logo from the PDF; stock placeholders on 17 product cards |
| Q10 | Final domain and host? **Launch blocker.** | `NEXT_PUBLIC_SITE_URL` unset, `noindex` |
| Q11 | Product 17: "Kerala" or "South India" in its name? | PDF name |
| Q12 | When was the LLP founded (separately from wholesale since 2004)? | Not stated |
| Q13 | Domain email instead of Gmail? | Gmail |

## 4. Design direction
Follow the PDF so that the site and the catalogue clearly belong together: clean, trustworthy and fresh, with generous spacing, no heavy gradients and no decorative animation.

**Minimal style (2027-01-01).** Based on current B2B design references: calm layouts, generous white space, one typeface with a clear size scale, few colours used as accents, hairline dividers instead of filled boxes, and motion only as feedback.
- Navy type on white. Green is a small accent (eyebrow dots, the month strip, step numbers, the words "South India" in the home title). Each page has one strong block of colour, the navy "Get in touch" panel.
- Text blocks reach the page edges on wide screens: page titles sit on the left with their introduction on the right, and the CTA panel, note box and privacy sections use the same two columns. Section titles stand alone (with at most a link such as "View all products" on the right), so the content below speaks for itself. Everything stacks on phones.
- Headings in Poppins 500 with tight letter-spacing; body text 400 in grey. Pill-shaped buttons.
- One type scale (`app/globals.css`): page titles (`text-display`, 30–48 px), section titles (`text-title`, 24–32 px), card and form-section titles (`text-subtitle`, 18–20 px) and intro text (`text-lead`, 17–18 px) grow smoothly with the screen width. Body text is 16 px, card text and hints 15 px; 14 px is kept for small print (breadcrumbs, counters, the copyright line).
- Header: the "VS" mark (the footer keeps the full logo with the name), the three links centred in a pill-shaped group (the current page on a white chip) and "Request a quote". No line at the top of the page; once it scrolls, a hairline and a soft shadow fade in (CSS scroll timeline, no JavaScript). On small screens, a bordered menu button opens large links with chevrons.
- Buttons: pills 40 px tall (44 px for the main hero and panel actions), 15 px text, with a 44 px tap area; main actions end in a small round arrow chip; a slight press effect. Filter chips match (40 px, with a count badge).
- Motion, all off under reduced motion: FAQ answers slide open and fade in, the plus turns into a cross; the floating WhatsApp button shows a small "Have a question? Chat with us on WhatsApp" card on hover or keyboard focus (Escape closes it).
- Fluid spacing, like the type: sections 56–96 px apart (`py-section`), a section title 32–44 px above its content (`mt-stack`), and 20–24 px between cards. On wide screens the home hero fills the first screen below the header, with the trust points along its foot; the next section starts on scroll. Product cards have a 1 px border, no shadow and no coloured header; the four category cards are tinted pale blue and pale green with a large number.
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
| pale blue / pale green | `#F2F6FB` / `#EAF5E8` | One section band per page; the "Please note" box and category cards |
| WhatsApp green | `#25D366` | Only behind the white WhatsApp logo (their rules forbid recolouring it); never behind text |
| line-strong | `#7A889C` | Borders of form fields, chips and outline buttons (3.6:1) |

- Font: Poppins. Logo: the PDF copy on white (480 × 273 px, served scaled down to 320 × 182 px), never stretched or redrawn, and temporary until Q9. The header shows only the "VS" mark, cropped from the same logo (`public/brand/logo-mark.png`).
- Product cards keep the catalogue's content and numbering: name with its catalogue number, description, then the min. order, packing and availability rows. A 12-month strip sits directly under the availability row, only when the months vary (a season or a peak), so the text above it is its key: solid green marks the months the text names, soft green the rest of a year-round product's months, grey months with no supply. Plain year-round products show no strip. Every card has the product photo across the top (3:2, edge to edge, a hairline below), or a plain pale-blue placeholder with a sprout icon where there is none, so cards in a row line up. The home page uses a compact card: photo, name, one availability line with a calendar icon, and the enquiry button (no strip, no catalogue number).
- Cards work without photos. No stock or AI images presented as the company's own, with one recorded exception: at the owner's request (2027-01-02), the product cards show free-licence stock photos (Unsplash and Pexels, credited in `docs/photo-credits.md`) as placeholders, to be replaced with the company's own before launch. Chinese Potato (Koorka) has none, because no free photo of it exists and a look-alike would mislead.
- Until the company's own photos exist (Q9), the home hero shows a dotted globe centred on South Asia (land from Natural Earth, public domain) with a Kerala pin and thin green curves fanning out in every direction, labelled "International markets". The curves fade out instead of ending at a place, because only "the UAE and other international markets" is confirmed, and there is no plane, ship or port name, as Q8 is open.
- WhatsApp buttons and links use the official WhatsApp glyph (2026 logo pack from Meta's Brand Resource Center), unchanged and only in WhatsApp green or white.
- Always-visible enquiry paths: "Request a quote" in the header, and a bottom bar on mobile (a round WhatsApp button with the official logo, or the enquiry list count and Continue) that never covers form controls.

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
| `/` | Hero (with the export globe, and the trust points in a row below), categories, featured products with photos, why buyers, order steps, CTA |
| `/products` | All 18 products grouped by category, with photos, one toolbar for search and category filters (with counts), a note that months are indicative and "Add to enquiry" on each card, plus the PDF's "Please note" |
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
2. "Send on WhatsApp" (`wa.me/<digits>?text=…`), "Send by email" (`mailto:` with subject and body) and "Open in Gmail" (Gmail's web compose page, for buyers with no email app set up, where `mailto:` opens nothing) are real links opened from the click. All carry the same message, with empty fields left out (`lib/quote.ts`).
3. Errors appear beside each field and in a summary; focus moves to the first error, and typed values are kept.
4. "Copy message" and a preview for buyers without WhatsApp or an email app.
5. Never say "Enquiry sent". The buyer is told the message still has to be sent from their own app.
6. The site can't see what happens in WhatsApp or the email app, so after a send button it asks "Did you send it?" (focus moves there when the buyer comes back to the tab). "Yes, I sent it" clears the form and the enquiry list and shows a thank-you; "Not yet" keeps everything; editing the form dismisses the question. If the app didn't open, the question offers Gmail and copying the message or our email address.
7. The draft and the open question are kept in `sessionStorage` (`lib/quote-draft.ts`), so a phone reloading the page while WhatsApp is open loses nothing. They are cleared on "Yes" or when the tab closes, and products taken off the enquiry list elsewhere drop out of the draft.
8. The required date can't be before today.
9. Tests: message format, encoding (line breaks, `&`, `#`, `+`, emoji, Arabic, lone surrogates), the Gmail link, validation (including past dates), limits, draft reading and merging, and month ranges across the new year.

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

### Home and layout refresh (2027-01-02)
- [x] Text aligned to the page width: split section and page headers, CTA panel with the buttons on the right, note box and privacy sections in two columns on wide screens
- [x] Home hero: larger title with a green accent, pale-green panel with the Kerala → UAE drawing and the trust points (with icons); tinted, fully clickable category cards; larger headings and small text
- [x] Official WhatsApp logo on the floating button, the enquiry bar, the quote form, the CTA panel and the contact list
- [x] Checked offline at 320–1440 px (no overflow) and with axe (no violations); recheck with the real Poppins in `pnpm build` / `pnpm preview`

### Quote form follow-up (2027-01-02)
- [x] "Did you send it?" after WhatsApp, email, Gmail or copy; "Yes" clears the form and the enquiry list and shows a thank-you; the draft survives a reload (per-tab `sessionStorage`)
- [x] Email fallback: "Open in Gmail", and copying the message or our address (a `mailto:` link needs an email app set up on the device)
- [x] Form redesign: numbered section cards, a send panel, a product row that lays out by its own width, aligned phone and email fields, no past required dates; privacy page updated
- [x] Checked offline at 360, 390, 1024 and 1440 px, with axe in the filled, error, "Did you send it?" and thank-you states; recheck with the real Poppins in `pnpm build` / `pnpm preview`

### Type, header and hero map (2027-01-02)
- [x] One fluid type scale (display, title, subtitle, lead) used by every page; hints, errors, eyebrows and the footer text raised from 14 to 15 px
- [x] Header: centred pill-shaped navigation with the current page on a white chip, arrow on "Request a quote", bordered menu button and larger mobile links
- [x] Home hero: a map of the Arabian Sea with Kerala and the UAE labelled, in place of the rings; trust points moved to a row under the hero
- [x] Checked offline at 360–1440 px (no overflow) and with axe; recheck with the real Poppins in `pnpm build` / `pnpm preview`

### Globe, photos, smaller type and spacing (2027-01-02)
- [x] Home hero: title says "for international buyers"; the UAE map replaced by a dotted globe with curves fanning out from Kerala
- [x] Home section headings without the side text; "A selection of our products" keeps only "View all products"
- [x] Smaller type on desktop (h1 48 px, h2 32 px at most), phone sizes checked (h1 30 px, body 16 px, fields 16 px so iOS does not zoom)
- [x] More room: fluid `section` and `stack` spacing tokens on every page, wider card gaps, roomier page headers and trust row
- [x] Temporary stock photos on the six home cards (WebP, 960 × 640, credits in `docs/photo-credits.md`); photo after the text in the source so screen readers reach the name first
- [x] Checked offline at 320–1440 px (no overflow) and with axe on every page and state; recheck with the real Poppins in `pnpm build` / `pnpm preview`
- [ ] Replace the stock photos with the company's own before launch (Q9), and add one for Chinese Potato

### Hero screen, header, buttons and photos on Products (2027-01-02)
- [x] Home hero fills the first screen on wide screens; section spacing reduced to 56–96 px
- [x] Header: no line at the top, a hairline and soft shadow once the page scrolls; the "VS" mark as the header logo (full logo in the footer)
- [x] Hero caption "Farm-fresh and carefully graded" (was "Fresh from South India")
- [x] Smaller, refined buttons (40/44 px with a 44 px tap area, arrow chip, press effect)
- [x] Photos on the Products page cards too: 11 more stock photos, a placeholder for Chinese Potato
- [x] Products toolbar: search with a clear button, compact chips with count badges, result count and season note along its foot
- [x] FAQ answers slide open and fade in; WhatsApp button shows a "Have a question?" card on hover or focus
- [x] Address starts at Thalayolaparambu everywhere ("Cylon Kavala" removed at the owner's request)
- [x] Checked offline at 320–1440 px (no overflow) and with axe on every page and state; recheck with the real Poppins in `pnpm build` / `pnpm preview`
- [x] Quote page "Contact us directly" as a bordered card (`ContactCard`, smaller type): phone, WhatsApp and email as labelled rows with icon chips, the company name in the address, a clear map link
- [x] "Get in touch" panel: text and buttons together on the left, an "Include in your enquiry" checklist on the right (between them on phones)
- [x] Fixed a dev-only hydration error on the quote page (`use(browser())` in `QuoteFormWithParams`) and the smooth-scroll warning (`data-scroll-behavior`)

### Phase 2: Polish, SEO, launch
- [x] Per-page metadata and Open Graph image
- [x] `sitemap.ts`, `robots.ts`, `manifest.ts`, canonical URLs
- [x] JSON-LD `Organization` (name, address, phone, email only)
- [ ] ~~Product detail pages `/products/[slug]`~~: deferred, because the catalogue fits on one page. Revisit when photos and longer descriptions exist.
- [x] Privacy page
- [ ] ~~Analytics~~: dropped. No trackers or cookies unless the owner asks.
- [ ] Answer the launch blockers (§3 Q1, Q10)
- [ ] Review deployment on Vercel: `NEXT_PUBLIC_SITE_URL` unset (so `noindex`), security headers from `vercel.json`
- [ ] Deploy with the custom domain and `NEXT_PUBLIC_SITE_URL`, plus security headers on the host. Vercel Hobby is non-commercial only: use Pro or another static host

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
