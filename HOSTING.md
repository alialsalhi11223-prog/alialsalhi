# Hosting, Domain & Deployment Guide

Prices below were checked in December 2026 and change often — always confirm the exact
number at checkout before paying. First-year "promo" prices are rarely the renewal price,
so the table shows both.

## 1. Hosting comparison

| | Vercel (Hobby) | **Netlify (Free)** | Cloudflare Pages | GitHub Pages | DigitalOcean | Framer Hosting |
|---|---|---|---|---|---|---|
| Monthly cost | $0 | $0 | $0 | $0 | from ~$6/mo (droplet) | from ~$10–20/mo |
| **Commercial use on free tier** | ❌ Prohibited by ToS (personal/non-commercial only) | ✅ Allowed | ✅ Allowed | ❌ Prohibited by ToS ("not… for an online business") | ✅ (you own the server) | ✅ |
| Free bandwidth | 100GB (non-commercial only) | ~100GB/mo | Unlimited | ~100GB/mo | depends on droplet | depends on plan |
| Custom domain + free SSL | ✅ | ✅ | ✅ | ✅ | manual (you configure it) | ✅ |
| Deploys from GitHub | ✅ | ✅ | ✅ | ✅ | manual / CI needed | N/A — Framer's own builder, not this codebase |
| Built-in CMS login (Decap/Netlify Identity) | needs external OAuth app | ✅ built in, free, zero setup | needs external OAuth app (e.g. a small Cloudflare Worker) | needs external OAuth app | you'd run it yourself | N/A |
| Contact form backend needed | Formspree (free) | Formspree (free) *or* Netlify Forms (also free) | Formspree (free) | Formspree (free) | Formspree (free) | built-in |
| Server/maintenance | none | none | none | none | **you maintain the server, OS updates, security** | none |
| Fit for this project | Would work, but says "no commercial use" in writing — risky once the site starts bringing in business | **Best fit** | Great once traffic grows or the free-tier CMS login friction is worth it | Technically against their ToS for this use case | Overkill — a static site needs no server at all | Not applicable — this project isn't a Framer site |

### Recommendation

- **Now: Netlify (free plan).** It explicitly allows commercial use, gives you a free
  custom domain + SSL, and — uniquely among the free options — includes **Netlify
  Identity + Git Gateway**, which is what lets the `/admin` content editor (Decap CMS) log
  you in securely with no password ever written into the website's code, at zero extra
  cost and zero extra setup.
- **Later, if you outgrow it: Cloudflare Pages.** Unlimited free bandwidth and the same
  commercial-use allowance, for when the site gets serious traffic. The one extra step is
  wiring up a small free OAuth proxy for the CMS login (a well-documented 10-minute task
  — e.g. deploying the open-source `decap-proxy` as a Cloudflare Worker).
- DigitalOcean and Framer Hosting are not a good fit here: DigitalOcean means you now run
  and secure a server for a job a free static host already does for free, and Framer
  Hosting only serves sites built in Framer's own visual editor (not this codebase).

## 2. Domain comparison

| | .com | .me | .sa | .co |
|---|---|---|---|---|
| First-year promo | ~$7–11 | ~$2–10 | — (see below) | ~$12–20 |
| **Typical renewal (what you'll actually pay most years)** | **~$14–18/yr** | ~$18–24/yr | ~$240–400/yr | **~$35–45/yr** |
| Eligibility | open to anyone | open to anyone | requires a Saudi national ID/Iqama (individual) or commercial registration (company) | open to anyone |
| Trust/recognition | highest — the default expectation | good, playful fit for ".me" as a personal brand | strong local trust signal in Saudi Arabia, but priced for businesses | shorter, but the priciest renewal of the four |

**Recommendation:** register **alialsalhi.com**. It's the cheapest to hold long-term, it's
what people will type from memory, and nothing about a ".me" or ".co" ending adds enough
to justify the extra cost. Skip **.sa** for now — the renewal cost (~$240–400/year) is
built for commercial entities, not a personal brand site; revisit it only if/when the
paid-services side of this grows into a registered business. I have **not** registered any
domain on your behalf, as instructed.

## 3. Step-by-step: from your Mac to a live, custom-domain site

### a) Push the project to GitHub
```bash
cd alialsalhi
git init
git add .
git commit -m "Initial commit"
```
Create a new, empty repository named `alialsalhi` at github.com/new (do **not** add a
README there), then:
```bash
git remote add origin https://github.com/<your-username>/alialsalhi.git
git branch -M main
git push -u origin main
```

### b) Connect it to Netlify
1. Sign up at netlify.com (free) and click "Add new site" → "Import an existing project."
2. Pick GitHub, authorize, and select the `alialsalhi` repo.
3. Build settings are auto-detected from `netlify.toml`-equivalent defaults, but set them
   explicitly if asked: **Build command:** `npm run build` · **Publish directory:** `dist`
4. Click Deploy. In a minute or two you'll have a live `*.netlify.app` URL.

### c) Add environment variables
In Netlify: Site settings → Environment variables → add
`PUBLIC_CONTACT_FORM_ENDPOINT` with the value from your free Formspree form (sign up at
formspree.io, create a form, copy its endpoint URL). Redeploy once added.

### d) Connect your custom domain
1. Buy `alialsalhi.com` at the registrar of your choice (Namecheap and Cloudflare Registrar
   are both reputable and inexpensive).
2. In Netlify: Site settings → Domain management → Add a domain → enter `alialsalhi.com`.
3. Netlify shows you DNS records to add at your registrar (usually one `A` record for the
   apex domain and a `CNAME` for `www`). Add them in your registrar's DNS panel.
4. Wait 10 minutes–a few hours for DNS to propagate. Netlify issues a free SSL certificate
   automatically once it detects the domain is pointed correctly.

### e) Turn on the CMS login (one-time)
1. In Netlify: Site settings → Identity → Enable Identity.
2. Under Identity → Registration, set it to "Invite only."
3. Under Identity → Services, enable **Git Gateway**.
4. Identity tab → "Invite users" → invite your own email. You'll get an email to set a
   password (this password is yours alone — it is never stored in the website's code).
5. Visit `https://alialsalhi.com/admin/` and log in. You can now edit all site text and
   toggle which projects are published, visually, from any browser.

### f) Updating content afterwards
- **Through the CMS** (`/admin`): edit, click "Publish" — Netlify rebuilds and redeploys
  automatically within ~1 minute.
- **By hand:** edit `src/content/site.ar.json` / `site.en.json` (or any component), then:
  ```bash
  git add -A
  git commit -m "Update content"
  git push
  ```
  Netlify redeploys automatically on every push to `main` — this is what "publishing so
  every visitor sees it" means; nothing is ever saved only to your own device.

### g) Backups
- Your GitHub repository **is** your backup and full version history — every change is a
  commit you can look back at or undo (`git log`, `git revert`).
- Optional extra safety: turn on GitHub's own repository backups, or simply
  `git clone` the repo to an external drive occasionally.

### h) Migrating to another host later
Because this is a plain static Astro build with no Netlify-specific features baked in,
moving to Cloudflare Pages, Vercel, or anywhere else later is just: connect the same GitHub
repo, set the same build command/output directory, add the same environment variable, and
repoint the domain's DNS. No code changes needed.
