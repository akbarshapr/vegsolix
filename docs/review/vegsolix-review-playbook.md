# VEGSOLIX: check and fix playbook

Compare the project with this file, fix what does not match, and report briefly. This file is the only checklist.

**To run one level,** start a fresh Claude Code session in the project folder and send:

> Read `docs/review/vegsolix-review-playbook.md` and run Level 1. Make the fixes, then give me the short report.

Change the number for each level, from 1 to 6.

---

## Rules for every level

1. **Check, fix, verify.** Go through each point in the level. If the project already meets it, leave it alone. If it does not, fix it.
2. **Stay inside this checklist.** Do not add features, rewrite working code or change things because of personal taste. If you notice something serious that is not listed here, mention it in one line and do not fix it.
3. **Work on a branch** called `review-fixes`. Create it if it does not exist. If there is uncommitted work, stop and ask me first. Make one commit per level, and keep renames in their own commit. Do not push, merge or deploy.
4. **Ask me before you** change a public URL, add a dependency, remove a page or feature, replace the whole colour palette, or change a phone number, email or address.
5. **Never invent facts.** Do not add certifications, clients, testimonials, statistics, prices or delivery times. If the site shows a business fact that is not in this file, leave it and mention it in the report.
6. **Prove that it works.** After the fixes, run lint, type-check, any existing tests and the production build. Look at the changed pages in a browser at 390 px and 1440 px if you can. Never send a real WhatsApp message or email.

### Report format

Reply in the chat only, in no more than 10 short lines. Do not create report files, scores, tables or long explanations.

- **Changed:** one line for each fix, grouped where possible.
- **Needs you:** questions, or items you could not fix.
- **Checks:** lint, types, tests and build, each marked passed, failed or not run.

If nothing needed fixing, say so in one line. Always report a failed or skipped check honestly.

---

## Business facts

- **Company:** VEGSOLIX EXPORTS LLP is a Kerala-based exporter of fresh vegetables, fruits and agricultural produce. The site is for business buyers in the UAE.
- **Address:** Cylon Kavala, Thalayolaparambu, Kottayam, Kerala, India
- **Phone:** +91 73567 23138 | **Email:** vegsolixexports@gmail.com
- **Trust points:** vegetable wholesale since 2004; own farms, where *part* of the produce is grown; farm-direct supply from South India.
- **Reasons to buy:** own farms and wholesale experience; careful grading and packing; flexible supply with mixed-product consignments and custom packing; clear communication.
- **Order steps:** 1. Send your enquiry. 2. Receive our quotation. 3. Confirm specifications. 4. Order and packing. 5. Dispatch and documents.
- **Every product:** packing is "As per buyer's requirement" and the minimum order is "On request". Availability is indicative and depends on the season and crop.

| # | Product | Category | Availability |
|---|---|---|---|
| 1 | Bird's Eye Chillies | Chillies & Roots | Year-round |
| 2 | Green Chillies | Chillies & Roots | Year-round |
| 3 | Fresh Ginger | Chillies & Roots | Year-round, peak Dec–Mar |
| 4 | Shallots | Chillies & Roots | Year-round |
| 5 | Chinese Potato (Koorka) | Chillies & Roots | Seasonal, approx. Nov–Mar |
| 6 | Drumsticks | Everyday Vegetables | Year-round, peak Mar–Jun |
| 7 | Cluster Beans | Everyday Vegetables | Year-round |
| 8 | Bitter Gourd | Everyday Vegetables | Year-round |
| 9 | Bottle Gourd (Lauki) | Everyday Vegetables | Year-round |
| 10 | Chow Chow (Chayote) | Everyday Vegetables | Year-round |
| 11 | Kovakka (Ivy Gourd) | Everyday Vegetables | Year-round |
| 12 | Ladies Finger (Okra) | Everyday Vegetables | Year-round |
| 13 | Raw Green Mangoes | Fruits & More | Seasonal, approx. Feb–May |
| 14 | Indian Gooseberries (Amla) | Fruits & More | Seasonal, approx. Nov–Feb |
| 15 | Coconut | Fruits & More | Year-round |
| 16 | Fresh Banana Leaves | Fruits & More | Year-round |
| 17 | Other Seasonal Kerala Vegetables | Seasonal Specials | Seasonal; ask for current list |
| 18 | Seasonal Tropical Fruits | Fruits & More | Seasonal; ask for current list |

---

## Level 1: Content

- [ ] All 18 products are present, with the correct name, category, availability, packing and minimum order.
- [ ] The phone number, email and address match this file everywhere, including links, the footer and metadata.
- [ ] The site covers the company, products, reasons to buy, order steps, contact details and a short privacy note.
- [ ] The text never says that all produce comes from the company's own farms, or that it has been *exporting* since 2004.
- [ ] The text says "competitive prices" instead of "best prices".
- [ ] No placeholder text, sample data, dead links or empty social icons remain.
- [ ] No year is out of date. The copyright year is not typed by hand.
- [ ] Spelling, grammar and product names are correct and consistent. Sentences are short and easy for a UAE buyer to understand.

## Level 2: Structure, naming and code

- [ ] All text, products and business details live in one typed content location. Components contain no hard-coded business details.
- [ ] Each contact detail is defined once. Changing the phone number or adding a product means editing one file, plus an image for a new product.
- [ ] Folders are simple and logical. There are no duplicate components, unused files, unused packages or leftover template code.
- [ ] Files, components, functions, variables, types, product slugs and images have clear names that follow one convention for each group.
- [ ] TypeScript is strict, with no `any` and no hidden errors.
- [ ] Client components are used only where the browser is needed. There is no unnecessary state or effect.
- [ ] Next.js features for images, fonts, links, metadata and the 404 page are used as documented for the installed version.
- [ ] Colours, spacing and font sizes come from shared design values.
- [ ] Small tests cover the message text, link encoding, form validation and seasons that cross the new year. If there is no test runner, ask before adding one.

## Level 3: Visual design

- [ ] The first screen on a phone shows what is supplied, by whom and for whom, with one clear "Request a quote" button.
- [ ] The design follows the brand: navy `#12315C`, blue `#2B7BD0`, green `#3F9A3A`, grey `#5B6675`, pale blue `#F2F6FB`, pale green `#EAF5E8` and the Poppins font.
- [ ] Buttons, cards, inputs, badges, icons and links look the same everywhere.
- [ ] Headings, text sizes, spacing and alignment follow one consistent system. No area is crowded or strangely empty.
- [ ] Hover, focus, selected, disabled, error and empty states are all designed.
- [ ] The logo and images are sharp, correctly proportioned and consistent. Cards look tidy when a product has no photo.
- [ ] No stock or generated image is presented as the company's own farm or produce.
- [ ] Animation is subtle and turns off for people who prefer reduced motion.
- [ ] Nothing overflows, overlaps or is cut off at 360, 390, 768, 1024 and 1440 px.

## Level 4: User experience and quote form

- [ ] The header, mobile menu, current-page indicator, footer, Back button and 404 page all work well.
- [ ] Products can be filtered by category and searched. Okra, chayote, ivy gourd, amla, lauki and koorka all find the right product. A search with no result shows a helpful message.
- [ ] Seasons are easy to understand, including ranges such as Nov–Mar.
- [ ] A buyer can add several products to one enquiry, sees clear feedback, and finds them already filled in on the form.
- [ ] The form asks for the name, company, country or city, destination port or airport, products with quantity and unit, packing, required date and message. Only the name, the destination, and at least one product or a message are required.
- [ ] Errors appear beside the field, focus moves to the first error, and typed text is never lost.
- [ ] "Send on WhatsApp" and "Send by email" create the same tidy message, without empty fields.
- [ ] The WhatsApp link uses `https://wa.me/917356723138?text=…`. Line breaks, `&`, `#`, `+`, `%`, emoji and Arabic text arrive unchanged in both links.
- [ ] Very long text and zero, negative or invalid quantities are handled sensibly.
- [ ] The site tells the buyer to press send in their own app. It never says "Enquiry sent".
- [ ] A "Copy message" button and visible contact details help buyers whose app does not open.
- [ ] The floating WhatsApp button never covers content or form controls.

## Level 5: Accessibility

- [ ] The whole site works with only a keyboard, with visible focus and a skip link. The Escape key closes the mobile menu, and focus returns to the menu button.
- [ ] Each page has one `h1`, a logical heading order, proper landmarks and the correct page language.
- [ ] Every field has a label, and its error is linked to it and announced.
- [ ] Screen readers hear updates such as "product added" and the number of search results.
- [ ] Normal-size text has a contrast of at least 4.5:1. The brand blue (4.33:1) and green (3.56:1) fail on white, and so does white text on them. Use navy or a slightly darker shade there.
- [ ] Images have useful alternative text, and icon-only buttons have names.
- [ ] Main controls are about 44 px in size. The layout works at 200% zoom and at 320 px width.
- [ ] Meaning is never shown by colour alone.
- [ ] An automated check such as axe finds no serious issue on any page.

## Level 6: Performance, SEO and launch

- [ ] Lighthouse on mobile, run on the production build, scores at least 95 in every category. LCP is under 2.5 s and CLS is under 0.1.
- [ ] Images have the right size and format. The main image at the top is not lazy-loaded. Only the font weights in use are loaded.
- [ ] Every page has a unique title, a description, a canonical URL and a good link preview for WhatsApp.
- [ ] `sitemap.xml`, `robots.txt`, favicons and `Organization` structured data are correct, with no prices, ratings or reviews.
- [ ] The site address comes from one setting. No localhost or sample address appears in the production build.
- [ ] Product content is in the generated HTML and does not depend on JavaScript.
- [ ] No secrets are in the code or Git history. If you find one, tell me where it is without showing it.
- [ ] The package security audit shows no serious problem that affects the live site. Ask before any major version upgrade.
- [ ] The `docs/` folder is not published. There are no unexpected trackers or cookies, and the privacy note matches what the site does.
- [ ] `CONTENT-GUIDE.md` explains in simple steps how the owner can change a phone number, edit or add a product and replace a photo.

After Level 6, add one final line to the report: **Ready to launch: yes or no**, with the remaining blockers.
