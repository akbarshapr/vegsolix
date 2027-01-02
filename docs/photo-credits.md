# Photo credits

The photos on the product cards (home page and Products page) are **temporary
stock placeholders**, added on 2027-01-02 at the owner's request until the
company's own photos are ready. They are generic produce photos, not
Vegsolix's farms or produce, so replace them before launch (PLAN.md §8).

17 of the 18 products have one. Chinese Potato (Koorka) has none: no
free-licence photo of koorka exists, and a photo of a look-alike (taro, water
chestnut) would mislead, so its card shows a plain placeholder until the
company's own photo is added.

Both licences allow free commercial use without attribution; the credits are
kept here so the sources are known.

| File in `public/images/products/` | Photo | Photographer | Licence |
| --- | --- | --- | --- |
| `birds-eye-chillies.webp` | [Red chillies](https://unsplash.com/photos/red-chilies-11VU8ydkbiA) | Artem Beliaikin | [Unsplash License](https://unsplash.com/license) |
| `fresh-ginger.webp` | [Ginger roots](https://unsplash.com/photos/a-close-up-of-a-bunch-of-ginger-roots--vN_tvbzWJw) | Dean David | [Unsplash License](https://unsplash.com/license) |
| `shallots.webp` | [Red onions](https://unsplash.com/photos/red-onions-SPGtZ62qyyg) | Varun Gaba | [Unsplash License](https://unsplash.com/license) |
| `drumsticks.webp` | [Drumstick pods](https://www.pexels.com/photo/asparagus-in-a-kitchen-20466259/) | Sanjaykumar Pundge | [Pexels License](https://www.pexels.com/license/) |
| `ladies-finger.webp` | [Ladies finger](https://unsplash.com/photos/ladies-finger-lo-uDeMugA9ojU) | Elianna Friedman | [Unsplash License](https://unsplash.com/license) |
| `coconut.webp` | [Coconuts](https://unsplash.com/photos/wodR2zj3Nvc) | Maksim Lakutin | [Unsplash License](https://unsplash.com/license) |
| `green-chillies.webp` | [Green chillies](https://www.pexels.com/photo/green-chili-peppers-in-close-up-photography-10899475/) | Engin Akyurt | [Pexels License](https://www.pexels.com/license/) |
| `cluster-beans.webp` | [Cluster beans](https://www.pexels.com/photo/fresh-cluster-beans-piled-together-32421443/) | The Capturist | [Pexels License](https://www.pexels.com/license/) |
| `bitter-gourd.webp` | [Bitter gourd](https://www.pexels.com/photo/close-up-photo-of-bitter-gourd-4590490/) | Lars H Knudsen | [Pexels License](https://www.pexels.com/license/) |
| `bottle-gourd.webp` | [Bottle gourds](https://www.pexels.com/photo/close-up-of-fresh-green-bottle-gourds-39130946/) | Ahmad Khan | [Pexels License](https://www.pexels.com/license/) |
| `chow-chow.webp` | [Chayote](https://www.pexels.com/photo/green-fresh-chayote-in-close-up-photography-7543109/) | Daniel Dan | [Pexels License](https://www.pexels.com/license/) |
| `kovakka.webp` | [Tindora (ivy gourd)](https://www.pexels.com/photo/fresh-tindora-ivy-gourd-close-up-38226292/) | L. Lum | [Pexels License](https://www.pexels.com/license/) |
| `raw-green-mangoes.webp` | [Green mangoes](https://www.pexels.com/photo/close-up-of-fresh-green-mangoes-in-abundance-33079558/) | Uğurcan Özmen | [Pexels License](https://www.pexels.com/license/) |
| `indian-gooseberries.webp` | [Indian gooseberry](https://www.pexels.com/photo/indian-gooseberry-in-close-up-shot-14627739/) | Rajesh S Balouria | [Pexels License](https://www.pexels.com/license/) |
| `fresh-banana-leaves.webp` | [Banana leaf](https://www.pexels.com/photo/green-banana-leaf-in-close-up-photography-11872459/) | Raphael Brasileiro | [Pexels License](https://www.pexels.com/license/) |
| `other-seasonal-kerala-vegetables.webp` | [Vegetables at a market](https://www.pexels.com/photo/colorful-display-of-fresh-vegetables-at-market-41793006/) | Pramendra Singh | [Pexels License](https://www.pexels.com/license/) |
| `seasonal-tropical-fruits.webp` | [Tropical fruits](https://www.pexels.com/photo/close-up-photo-of-fruits-11490131/) | esrageziyor | [Pexels License](https://www.pexels.com/license/) |

Each was cropped to 3:2 and saved as WebP at 960 × 640 px (about 30–150 KB),
with camera data removed.

## Replacing a photo

1. Save your photo as WebP, 960 × 640 px (3:2, landscape), named after the
   product's `slug` in `content/products.ts`, e.g. `fresh-ginger.webp`.
2. Put it in `public/images/products/`, replacing the old file.
3. In `content/products.ts`, update the product's `image.alt` to describe your
   photo, and delete its `TODO(owner)` line. (For Chinese Potato, add an
   `image` entry as in CONTENT-GUIDE.md.)
4. Remove its row above. When no stock photos are left, delete this file.
