# Vegsolix Exports website

The marketing and enquiry site for VEGSOLIX EXPORTS LLP, an exporter of fresh vegetables and fruits from Kerala. It shows the 18-product catalogue from the company profile and collects quote requests by WhatsApp or email. There is no shop, cart, prices or backend.

[`PLAN.md`](PLAN.md) is the spec.

## Stack

Next.js 16 (App Router, static export to `out/`), React 19, TypeScript (strict), Tailwind CSS 4, Vitest and pnpm. Poppins is self-hosted through `next/font`, and `next build` downloads it once.

## Commands

```bash
pnpm install
pnpm dev            # development server
pnpm build          # static export to out/
pnpm preview        # serve out/ locally (run build first)
pnpm lint
pnpm typecheck
pnpm test
pnpm format         # Prettier, also sorts Tailwind classes
```

## Site address

The public address is read from one build-time setting:

```bash
NEXT_PUBLIC_SITE_URL=https://www.example.com pnpm build
```

It is used for canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and structured data. **While it is unset, every page is `noindex` and `robots.txt` disallows crawling**, so a preview deployment can't be indexed by mistake. Set it on the host for the production build only.

## Where things live

| Path                  | Contents                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/site.ts`     | Company name, phone, WhatsApp, email, address and logo: the single source for contact details                                                 |
| `content/products.ts` | The 18 products, categories and availability                                                                                                  |
| `content/pages.ts`    | All page copy                                                                                                                                 |
| `content/nav.ts`      | Header and footer links                                                                                                                       |
| `lib/`                | Quote message, WhatsApp and email links, validation, months, search and SEO helpers, with tests beside them                                   |
| `components/`         | `layout`, `ui`, `sections`, `forms` and `enquiry` (the enquiry list and bottom bar)                                                           |
| `app/`                | Routes: `/`, `/products`, `/about`, `/how-to-order`, `/request-a-quote`, `/privacy`, the 404 page, and the sitemap, robots and manifest files |
| `public/brand/`       | Logo, share image and app icons                                                                                                               |

## Hosting

`out/` is plain static files and can go on any static host. A static export can't set response headers itself, so add these on the host. `vercel.json` already sets them for Vercel; on other hosts use, for example, Netlify `_headers` or Cloudflare Pages `_headers`:

```
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
```

Add `Strict-Transport-Security: max-age=63072000; includeSubDomains` once the final domain serves HTTPS.

**Vercel:** import the GitHub repo (framework Next.js, other settings default) and add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1`, so the build uses the pnpm version in `package.json`. Leave `NEXT_PUBLIC_SITE_URL` unset on review deployments so they stay `noindex`. Vercel's Hobby plan is for personal or non-commercial use only, so the live company site needs the Pro plan or another static host. The site loads no third-party scripts, fonts, trackers or cookies. The enquiry list is kept only in the visitor's browser (`localStorage`).

## Before launch

See the open questions in `PLAN.md` §3. The launch blockers are: confirm that the phone number is also the WhatsApp number, set the final domain, and confirm the address details.
