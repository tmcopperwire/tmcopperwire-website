# TM Copper Wire website

Website for **TM Copper Wire / True Master Enamel Wire**, Gujranwala.
Live at **https://tmcopperwire.com**.

Built with [Astro](https://astro.build) (plain HTML output, almost no JavaScript) and hosted free on GitHub Pages.
Every push to the `main` branch builds and publishes the site automatically in about 1 to 2 minutes.

---

## 1. First-time setup (do this once)

### a) Push the code

```bash
git add -A
git commit -m "Launch TM Copper Wire website"
git push -u origin main
```

### b) Turn on GitHub Pages

1. Open the repo on GitHub: `tmcopperwire/tmcopperwire-website`.
2. **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab. The "Build & Deploy" run should go green (re-run it if it ran before step 3).

### c) Connect the domain `tmcopperwire.com`

**Recommended first:** verify the domain so nobody else can use it on GitHub.
Account avatar → **Settings → Pages → Add a domain** → enter `tmcopperwire.com` → GitHub shows a `TXT` record. Add it at the domain registrar, then click **Verify**.

Then in the repo: **Settings → Pages → Custom domain** → type `tmcopperwire.com` → **Save**.

At the domain registrar's DNS panel, delete any default "parking" A / CNAME records, then add:

| Type  | Name / Host | Value                    |
| ----- | ----------- | ------------------------ |
| A     | @           | 185.199.108.153          |
| A     | @           | 185.199.109.153          |
| A     | @           | 185.199.110.153          |
| A     | @           | 185.199.111.153          |
| AAAA  | @           | 2606:50c0:8000::153      |
| AAAA  | @           | 2606:50c0:8001::153      |
| AAAA  | @           | 2606:50c0:8002::153      |
| AAAA  | @           | 2606:50c0:8003::153      |
| CNAME | www         | tmcopperwire.github.io   |

DNS can take from a few minutes up to 24 hours. When the Pages settings show the DNS check as successful, tick **Enforce HTTPS**.
`www.tmcopperwire.com` will redirect to `tmcopperwire.com` automatically.

Source: [GitHub Docs: Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

---

## 2. Everyday changes

Edit a file, then:

```bash
git add -A
git commit -m "Describe the change"
git push
```

Watch progress in the **Actions** tab. Green tick = live. Red cross = the build failed and the old site stays online; open the run to see the error.

---

## 3. Where to change things

Most edits are in **`src/data/`**. Each file has notes at the top explaining what to change.

| I want to change…                                   | Edit this file                         |
| --------------------------------------------------- | -------------------------------------- |
| Phone, WhatsApp, email, address, map, opening hours | `src/data/site.ts`                     |
| Facebook / Instagram / YouTube / TikTok links       | `src/data/site.ts` → `social`          |
| Turn the Tawk.to live chat on or off                | `src/data/site.ts` → `tawk.enabled`    |
| Wire sizes and their uses (gauge table)             | `src/data/gauges.ts`                   |
| Regular stock range (shown as "Regular")            | `src/data/gauges.ts` → `regularRange`  |
| Varnish grades text                                 | `src/data/varnishes.ts`                |
| Team members                                        | `src/data/team.ts`                     |
| FAQs on the product pages                           | `src/data/faqs.ts`                     |
| Page text and layout                                | `src/pages/*.astro`                    |
| Colours and fonts                                   | `src/styles/global.css` (top of file)  |

**Photos**

- **Gallery:** drop `.jpg` / `.png` / `.webp` files into `src/assets/gallery/`. They show up automatically and are resized and compressed during the build. The file name becomes the caption (`01-factory-front.jpg` → "Factory front"). Once there are 6 or more photos, the placeholder drawings disappear.
- **Team photos:** put the photo in `src/assets/team/` and write its file name in `src/data/team.ts` (`photo: 'hafiz-usman.jpg'`).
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
| Gallery               | `/gallery/`                           | `src/pages/gallery.astro`                    |
| Contact               | `/contact/`                           | `src/pages/contact.astro`                    |

---

## 4. Speed and SEO (already built in)

- Static HTML with styles inlined, one self-hosted font (35 KB), almost no JavaScript. Lighthouse mobile scores 99–100 on every page.
- Images are converted to AVIF/WebP in several sizes automatically.
- The Tawk.to chat (~300 KB) and Google Map (~500 KB) load only when needed, so they don't slow the first view.
- Each page has its own title, description, canonical URL and social preview tags.
- `sitemap-index.xml` and `robots.txt` are generated on every build.
- Google structured data: LocalBusiness (name, phone, address, map), WebSite, breadcrumbs and FAQs.

**After the site is live:**

1. Add `https://tmcopperwire.com` to [Google Search Console](https://search.google.com/search-console) (Domain property, verify with a DNS TXT record) and submit `https://tmcopperwire.com/sitemap-index.xml`.
2. In the Google Business Profile, set the **Website** field to `https://tmcopperwire.com`.

---

## 5. Run it on your computer (optional)

Needs Node.js 22.23 or newer (`.nvmrc` pins 24).

```bash
npm install
npm run dev      # http://localhost:4321, refreshes as you edit
npm run build    # production build into dist/
npm run preview  # serve the production build
```
