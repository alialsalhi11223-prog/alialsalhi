# What's Missing — Checklist

Everything below is intentionally left blank or placeholder, per your instructions not to
invent fake data. Fill these in whenever you're ready; none of it blocks the site from
working today.

## Required before the site feels "finished"

- [ ] **The one hero photo** from `PHOTOSHOOT.md` (the site intentionally uses just this
      single photo — every other section was redesigned to work on typography alone, per
      your note). Once you have it:
  1. Drop the file into `public/images/`, e.g. `hero-portrait.jpg`.
  2. In `src/components/sections/Hero.astro`, replace the `<ImagePlaceholder label="..." />`
     line with:
     ```astro
     <img src="/images/hero-portrait.jpg" alt="Ali Alsalhi" class="aspect-[3/4] w-full rounded-sm object-cover" />
     ```
     (keeping the same `aspect-[...]` class that was already on the placeholder, so the
     layout doesn't shift).
- [ ] **Your start date at Muhr Holding** — left blank in `experience.startDate` in both
      content files, exactly as instructed, until you provide it.
- [ ] **Social links** (all currently empty in the `social` object of both content files —
      the site simply hides any icon/link whose value is empty, so nothing fake shows):
  - [ ] Personal email address
  - [ ] LinkedIn profile URL
  - [ ] TikTok profile URL (only once/if `@alialsalhi` is actually registered — nothing
        was assumed to be available)
  - [ ] Instagram profile URL (same note)
  - [ ] WhatsApp link (once added)
- [ ] **Formspree contact-form endpoint** — see `HOSTING.md` section "c) Environment
      variables." Until set, the form shows an honest "not active yet" message.

## Review before publishing (per your instructions)

- [ ] **The 5 project case studies** in `projects.items` (both content files) are all set
      to `"published": false` and marked as drafts. Review each one for anything
      confidential to Muhr Holding, fill in `challenge` / `role` / `outcome` /
      `lessons` where you're comfortable sharing specifics, then flip `"published"` to
      `true` for the ones ready to go public — see `README.md` section 3.
- [ ] **"How I Can Help" pricing** — section is visible (informational only, no prices or
      purchase flow), with `howICanHelp.pricingEnabled: false` reserved for later. Flip
      it on (and build out actual pricing/checkout) only once you're ready to offer paid
      services.
- [ ] **"Insights & Content"** — stays hidden until you add a first real item to
      `insights.posts` and set `insights.enabled: true`. Nothing fake has been pre-filled.

## Nice-to-have, future

- [ ] A short list of real past collaborators/testimonials, if any exist and you're
      comfortable sharing them — **none have been invented**, as instructed.
- [ ] Education / certifications section — intentionally left out of the structure
      entirely, since the brief said not to show it empty; happy to add a section once you
      have real items for it.
