# Raqmi212 — Premium creative agency website

Official portfolio website for **Raqmi212**, a Moroccan creative digital agency.
Think. Create. Connect. — *مشروعك يستاهل يبان*

Built as a real, production-ready website (not a mockup): React + Vite + TypeScript,
Tailwind CSS, Framer Motion and Lucide icons, fully responsive and Vercel-ready.

---

## 1. Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 18 + Vite 6 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion (with `prefers-reduced-motion` support) |
| Icons | lucide-react |
| Routing | react-router-dom 6 (client-side SPA) |
| i18n | Custom lightweight provider — **FR / EN / Darija (AR, RTL)** |

---

## 2. Getting started

Requirements: **Node.js 18+** and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build → ./dist
npm run build

# preview the production build locally
npm run preview

# type-check only
npm run typecheck
```

---

## 3. Project structure

```
public/
  logo.svg                 # official logo (used for favicon + brand mark)
  og-image.svg             # Open Graph / social preview image
  robots.txt
  portfolio/<slug>/        # portfolio images (see §6)
src/
  components/
    brand/                 # Logo
    layout/                # Navbar, LanguageSwitcher, Footer, PageHero
    home/                  # Hero, AboutTeaser, ServicesPreview, PortfolioPreview…
    portfolio/             # ProjectCard, PortfolioGrid
    services/              # ServiceBlock, ServiceVisual (5 unique compositions)
    process/               # ProcessTimeline
    contact/               # ContactForm
    ui/                    # Button, Section, Reveal, SmartImage, Marquee…
  data/                    # ← CENTRALIZED CONTENT (edit here)
    site.ts                # brand, email, Instagram, navigation
    services.ts            # the 5 services
    projects.ts            # portfolio projects
  i18n/
    locale.ts              # locales + meta
    ui.ts                  # all FR / EN / Darija copy
    LanguageProvider.tsx   # context, RTL handling, persistence
  pages/                   # one file per route
  hooks/
  index.css                # design tokens + component classes
  App.tsx                  # routes + page transitions
  main.tsx                 # app entry
```

---

## 4. Customization

### Brand, contact details and navigation
Edit [`src/data/site.ts`](src/data/site.ts): agency name, slogan, tagline, email,
Instagram URL/handle, location and the navigation items.

### Copy (all languages)
Every string lives in [`src/i18n/ui.ts`](src/i18n/ui.ts). `fr` is the **source of
truth**; `en` and `ar` are typed against it, so a missing translation is a
TypeScript error rather than a blank space in the UI. To add a language, extend
`LOCALES` in [`src/i18n/locale.ts`](src/i18n/locale.ts) and add the matching block.

> Arabic / Darija automatically switches the document to `dir="rtl"` and to the
> **Noto Kufi Arabic** font.

### Services
Edit [`src/data/services.ts`](src/data/services.ts). Each service defines a
`slug`, `number`, lucide `icon`, `accent` colour, and translated `title`, `short`,
`description` and `offerings` (the bullet list).

### Colours and typography
Design tokens are in two places:

* [`tailwind.config.ts`](tailwind.config.ts) — the palette + fonts.
* [`src/index.css`](src/index.css) — CSS custom properties (`--nav-h`, `--edge`, …)
  and the reusable component classes (`.btn`, `.glass`, `.eyebrow`, `.display-lg`…).

Palette: Midnight `#071426` · Deep `#102B45` · Petrol `#174B68` · Steel `#397D98`
· Light blue `#A8C7D5` · Cool white `#F0F3F5` · Electric cyan `#38E1FF` (accent).
Fonts: **Montserrat** (display) · **Inter** (body) · **Noto Kufi Arabic** (AR).

---

## 5. Adding a new project (no component changes needed)

Everything about the portfolio lives in [`src/data/projects.ts`](src/data/projects.ts).
To publish a new project:

1. **Add its images** to `public/portfolio/<slug>/` (see §6).
2. **Append an object** to the `projects` array:

```ts
{
  slug: "my-new-project",              // must match the folder name
  title: "My New Project",             // proper noun (same in every language)
  category: "web",                     // "web" | "graphic" | "social" | "invitations" | "cards"
  available: true,                     // ← publish it
  cover: "/portfolio/my-new-project/cover.jpg",
  gallery: [{ src: "/portfolio/my-new-project/01.jpg", alt: { fr: "…", en: "…", ar: "…" } }],
  tagline: { fr: "…", en: "…", ar: "…" },
  description: { fr: "…", en: "…", ar: "…" },
  direction: { fr: "…", en: "…", ar: "…" },
  deliverables: { fr: ["…"], en: ["…"], ar: ["…"] },
  tags: { fr: ["…"], en: ["…"], ar: ["…"] },
}
```

The portfolio grid, filters (`All / Web / Graphic Design / Social Media /
Invitations / Business Cards`), the home preview and the detail page all read from
this single file automatically.

**Honesty rules baked into the data layer**

* `available: false` → the project is **hidden** everywhere, and its detail URL
  renders the 404 page. This is how incomplete categories stay out of the site
  until real visuals exist.
* Every published project is rendered with a visible **“Concept Project”** badge.
  Nothing in this repository claims a paid client, a testimonial or a business
  result.
* No image is ever faked. If a file is missing, `SmartImage` shows a designed
  placeholder (with the image description) instead of a substitute picture.

---

## 6. Replacing the portfolio images

Drop real images into the matching folder under `public/` — the code already points
to these exact paths:

```
public/portfolio/nun-coffee/
  cover.jpg     # card + detail hero
  01.jpg  02.jpg  03.jpg              # gallery

public/portfolio/simo-coffee-truck/
  cover.jpg
  01.jpg  02.jpg  03.jpg

public/portfolio/social-media-management/
  cover.jpg
  01.jpg  02.jpg  03.jpg
```

* Format: **JPG/WebP**, landscape, ~**1600 px** wide is ideal (optimise before
  uploading — e.g. [squoosh.app](https://squoosh.app)).
* Keep the file names identical to the paths in `src/data/projects.ts`. Missing
  files simply show a placeholder, so nothing breaks while you add them.
* To use a different extension or extra shots, update `cover` / `gallery` in
  `src/data/projects.ts` to match.

---

## 7. Contact form (real delivery, never a fake success)

The form **never** reports success unless a real provider accepts the message.

1. Copy `.env.example` to `.env`.
2. Fill **one** provider:

   * **Formspree** — `VITE_FORMSPREE_FORM_ID=xxxxxx`
     (create a form at [formspree.io](https://formspree.io))
   * **Web3Forms** — `VITE_WEB3FORMS_ACCESS_KEY=xxxxxxxx-xxxx-…`
     (get a key at [web3forms.com](https://web3forms.com))

3. If **no** provider is configured, the form shows a clearly labelled
   **email fallback**: a `mailto:` link to `raqmi212.agency@gmail.com` pre-filled
   with the visitor's answers. It never pretends the message was sent.

Validation runs both client-side (per-field, French/English messages) and must be
enforced by the provider. Success is only shown after an HTTP `2xx` response.

---

## 8. SEO, accessibility & performance

* **SEO / Open Graph / Twitter** meta tags live in [`index.html`](index.html).
  Update `VITE_SITE_URL` in `.env` for the correct canonical URL. Replace
  `public/og-image.svg` with a 1200×630 image if you prefer a raster preview.
* **Accessibility**: semantic landmarks, a “Skip to content” link, visible focus
  rings, keyboard-operable nav/menus, and `aria` labelling on interactive controls.
* **Reduced motion**: all animations are disabled automatically when the OS
  requests reduced motion (`prefers-reduced-motion`).
* **Performance**: lazy-loaded images (`loading="lazy"`) via `SmartImage`, code
  built and minified by Vite, fonts loaded from Google Fonts with `preconnect`.

---

## 9. Deploying to Vercel

The repository already includes [`vercel.json`](vercel.json) (framework `vite`,
output `dist`, SPA rewrite to `index.html`).

**Option A — Dashboard**

1. Push the repo to GitHub.
2. On [vercel.com](https://vercel.com) → *New Project* → import the repository.
3. Vercel auto-detects Vite. Add the environment variables from §7 (optional).
4. Deploy.

**Option B — CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Any static host works too — just run `npm run build` and serve the `dist/`
folder with an SPA fallback to `index.html`.

---

## 10. Credits

Website designed & developed for **Raqmi212** — *Think. Create. Connect.*
Made with creativity in Morocco.
