# One-time setup: hosting, domain and Google

These steps happen outside the website code, on GitHub, at the domain registrar and in Google's tools. Do them once when launching the site. For editing and running the website itself, see [README.md](README.md).

---

## 1. Push the code

```bash
git add -A
git commit -m "Launch TM Copper Wire website"
git push -u origin main
```

## 2. Turn on GitHub Pages

1. Open the repo on GitHub: `tmcopperwire/tmcopperwire-website`.
2. **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab. The "Build & Deploy" run should go green (re-run it if it ran before step 3).

## 3. Connect the domain `tmcopperwire.com`

**Recommended first:** verify the domain so nobody else can use it on GitHub.
Account avatar → **Settings → Pages → Add a domain** → enter `tmcopperwire.com` → GitHub shows a `TXT` record. Add it at the domain registrar, then click **Verify**.

Then in the repo: **Settings → Pages → Custom domain** → type `tmcopperwire.com` → **Save**.

At the domain registrar's DNS panel (GoDaddy: **My Products → tmcopperwire.com → DNS**), first remove GoDaddy's defaults:

- delete the **A @** records pointing to `13.248.243.5` and `76.223.105.230` (GoDaddy parking / forwarding), and turn off **Forwarding** if it is on;
- change the **CNAME www** value from `@` to `tmcopperwire.github.io`.

The zone should then contain exactly these records for `@` and `www` (copy the AAAA values in full):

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

## 4. After the site is live

1. Add `https://tmcopperwire.com` to [Google Search Console](https://search.google.com/search-console) (Domain property, verify with a DNS TXT record) and submit `https://tmcopperwire.com/sitemap-index.xml`.
2. In the Google Business Profile, set the **Website** field to `https://tmcopperwire.com`.
