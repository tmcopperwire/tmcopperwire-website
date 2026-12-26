# TM Copper Wire website

Website for **TM Copper Wire**, Gujranwala.
Live at **https://tmcopperwire.com**.

Built with [Astro](https://astro.build) (plain HTML output, almost no JavaScript) and hosted free on GitHub Pages.
Every push to the `main` branch builds and publishes the site automatically in about 1 to 2 minutes.

One-time launch steps (GitHub Pages, the domain's DNS records, Google Search Console and Business Profile) are in [SETUP.md](SETUP.md).

---

## 1. Everyday changes

Edit a file, then:

```bash
git add -A
git commit -m "Describe the change"
git push
```

Watch progress in the **Actions** tab. Green tick = live. Red cross = the build failed and the old site stays online; open the run to see the error.

---

## 2. Where to change things

Most edits are in **`src/data/`**. Each file has notes at the top explaining what to change.

| I want to change…                                   | Edit this file                         |
| --------------------------------------------------- | -------------------------------------- |
| Phone, WhatsApp, email, address, map, opening hours | `src/data/site.ts`                     |
| Facebook / Instagram / YouTube / TikTok links       | `src/data/site.ts` → `social`          |
| Turn the Tawk.to live chat on or off                | `src/data/site.ts` → `tawk.enabled`    |
| Wire sizes and their uses (gauge table)             | `src/data/gauges.ts`                   |
| Regular stock range (shown as "Regular")            | `src/data/gauges.ts` → `regularRange`  |
| SWG converter readings, Grade 2 range, alternates   | `src/data/swg.ts`                      |
| Varnish grades text                                 | `src/data/varnishes.ts`                |
| Team members                                        | `src/data/team.ts`                     |
| FAQs on the product pages                           | `src/data/faqs.ts`                     |
| Page text and layout                                | `src/pages/*.astro`                    |
| Colours and fonts                                   | `src/styles/global.css` (top of file)  |

**Photos**

- **Gallery:** drop `.jpg` / `.png` / `.webp` files into `src/assets/gallery/`. They show up automatically and are resized and compressed during the build. Name each file in lowercase words joined by hyphens that say what it shows, because Google reads the file name (`tm-copper-wire-enamelled-wire-drum.webp`). Then add its caption and alt text to `photoInfo` in `src/data/gallery.ts`, which also sets the order. A photo not listed there still shows, last, with its file name as the caption. Once there are 6 or more photos, the placeholder drawings disappear.
- **Home page slideshow:** three background photos in `src/assets/hero/`. Each has a wide version (1920 × 800, subject in the right half because the text covers the left) and a `-mobile` version (960 × 840) for phones. To swap one, replace both files. Captions and alt text are at the top of `src/components/HeroSlides.astro`.
- **Product photos:** the home page, Products page and both product pages use photos from `src/assets/gallery/`. To swap one, change the import at the top of that page.
- **Team photos:** put the photo in `src/assets/team/`, named with the person's name and role, and write its file name in `src/data/team.ts` (`photo: 'hafiz-usman-ceo-tm-copper-wire.webp'`). Each person in that list gets a profile on the Team page.
- **Social share image** (shown when the link is shared on WhatsApp/Facebook): `public/og-image.jpg`, 1200 × 630 px.

**Pages and addresses**

| Page                  | URL                                   | File                                         |
| --------------------- | ------------------------------------- | -------------------------------------------- |
| Home                  | `/`                                   | `src/pages/index.astro`                      |
| About Us              | `/about/`                             | `src/pages/about.astro`                      |
| Meet our team         | `/team/`                              | `src/pages/team.astro`                       |
| Products              | `/products/`                          | `src/pages/products/index.astro`             |
| Enamelled Copper Wire | `/products/enamelled-copper-wire/`    | `src/pages/products/enamelled-copper-wire.astro` |
| Insulating Varnish    | `/products/insulating-varnish/`       | `src/pages/products/insulating-varnish.astro` |
| SWG to mm Converter   | `/swg-to-mm-converter/`               | `src/pages/swg-to-mm-converter.astro`        |
| Gallery               | `/gallery/`                           | `src/pages/gallery.astro`                    |
| Contact               | `/contact/`                           | `src/pages/contact.astro`                    |

---

## 3. Speed and SEO (already built in)

- Static HTML with styles inlined, one self-hosted font (35 KB), almost no JavaScript. Lighthouse mobile scores 99–100 on every page.
- Images are converted to AVIF/WebP in several sizes automatically.
- The Tawk.to chat (~300 KB) and Google Map (~500 KB) load only when needed, so they don't slow the first view.
- Each page has its own title, description, canonical URL and social preview tags.
- `sitemap-index.xml` and `robots.txt` are generated on every build.
- Google structured data: LocalBusiness (name, phone, address, map), WebSite, breadcrumbs and FAQs.

---

## 4. Run it on your computer (optional)

Needs Node.js 22.23 or newer (`.nvmrc` pins 24). With [nvm](https://github.com/nvm-sh/nvm), run these in the website folder (the first line is only needed once):

```bash
nvm install      # installs the Node version in .nvmrc
nvm use          # switches this terminal to it
npm install
npm run dev      # http://localhost:4321, refreshes as you edit
npm run build    # production build into dist/
npm run preview  # serve the production build
```
