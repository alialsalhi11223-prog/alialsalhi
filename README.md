# alialsalhi — Ali Alsalhi Personal Portfolio

A bilingual (Arabic/English) personal brand and portfolio site for **Ali Alsalhi** — Business
Development at Muhr Holding (محر القابضة). Built as a real, production-ready project: full
source code, no lock-in to any page builder.

- **Framework:** [Astro](https://astro.build) (static output) + [Tailwind CSS v4](https://tailwindcss.com)
- **Interactive bits:** a few small [React](https://react.dev) islands (mobile menu, hero
  animation, contact form, scroll progress bar) using [Framer Motion](https://www.framer.com/motion/)
  for the Framer-inspired reveal animations
- **Languages:** Arabic (default, `/`) and English (`/en/`), full RTL/LTR support
- **Content:** structured JSON files (`src/content/site.ar.json` / `site.en.json`) — no
  database needed. Editable by hand, or through the optional CMS (see below)

---

## 1. Run it on your Mac

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
cd alialsalhi
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:4321`). Changes to any file reload
automatically.

To check everything builds correctly (same check used before deploying):

```bash
npm run build
npm run preview   # serves the production build locally
```

---

## 2. Project structure

```
src/
  content/           ← ALL the text content lives here (edit these two files)
    site.ar.json
    site.en.json
  components/
    sections/         ← one file per homepage section (Hero, About, Projects, …)
    islands/          ← the small interactive React components
  layouts/            ← the shared <head>, header, footer wrapper
  pages/              ← routes: "/" (Arabic), "/en/" (English), "/projects/[slug]", "/en/projects/[slug]"
  i18n/ui.ts          ← short UI labels (buttons, nav) in both languages
public/
  images/             ← static images (favicon, og-cover, and your future photos)
admin/                ← optional Decap CMS (see "Content management" in HOSTING.md)
```

## 3. Editing content yourself (no code required)

Everything on the site — the hero text, experience bullet points, project case studies,
expertise areas, contact form fields, social links — comes from two files:

- `src/content/site.ar.json` (Arabic — default language)
- `src/content/site.en.json` (English)

Open either one in any text editor (or in the CMS described in `HOSTING.md`), change the
text between the quotes, save, and the site rebuilds automatically once deployed.

**Projects:** every project in `projects.items` has a `"published": false` flag. The site
intentionally hides a project from the public "Selected Projects" section until you flip
that to `true` — this matches your instruction to keep the five case studies as drafts
until you've reviewed what can be shared without exposing confidential company information.

**"How I Can Help":** controlled by `howICanHelp.enabled` (section visibility) and
`howICanHelp.pricingEnabled` (reserved for later, once you're ready to sell paid services —
no pricing or payment UI exists yet).

**"Insights & Content":** stays hidden automatically until you add your first real item to
`insights.posts` — at that point set `insights.enabled` to `true`.

## 4. Images

Every photo slot on the site currently shows an elegant placeholder with a label (e.g.
"Hero portrait", "Reviewing documents and plans"). See **`PHOTOSHOOT.md`** for the exact
shot list, dimensions, and styling guidance, then see **`MISSING_ASSETS.md`** for exactly
which files to drop into `public/images/` and what to name them, and where to swap each
`<ImagePlaceholder>` for a real `<img>`.

## 5. Colors, fonts & identity

See **`COLORS_FONTS.md`** for the full palette and type system, and how to adjust them
(one file: `src/styles/global.css`).

## 6. Hosting, domain, deployment & backups

See **`HOSTING.md`** — it compares Vercel / Cloudflare Pages / Netlify / GitHub Pages /
DigitalOcean / Framer Hosting with current pricing and commercial-use terms, gives a
recommendation, and walks through every step from "push to GitHub" to "your own domain is
live with HTTPS" to "how to publish an edit" to "how to back up."

## 7. The contact form

The form is wired to [Formspree](https://formspree.io) (a free service made exactly for
static sites like this one — no backend server needed). Until you create your free
Formspree form and paste its endpoint into `.env` (see `HOSTING.md`), the form will show an
honest "not active yet" message instead of pretending to send your message — it never fakes
a success state.

## 8. What's still missing (from you)

See **`MISSING_ASSETS.md`** for the full checklist: photos, your start date at Muhr Holding,
social links, and anything else the brief asked to be left blank until you provide it.

---

Built with Astro + Tailwind + React. No "Made with …" branding appears anywhere on the
public site, as requested.
