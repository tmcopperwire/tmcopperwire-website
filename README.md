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

## 3. Run it on your computer (optional)

Needs Node.js 22.23 or newer (`.nvmrc` pins 24).

```bash
npm install
npm run dev      # http://localhost:4321, refreshes as you edit
npm run build    # production build into dist/
npm run preview  # serve the production build
```
