# Unnati Agarwal — Portfolio

A personal portfolio for **Unnati Agarwal**, a data scientist working at the intersection of biomedical informatics, healthcare, and insurance analytics. Built as a single-page Next.js app with a deliberately editorial, dark-mode aesthetic — serif display type, mono accents, asymmetric layouts, and metric-forward project cards designed to read in five seconds.

## Highlights

- **Editorial dark theme** — Instrument Serif × IBM Plex Sans × IBM Plex Mono, warm bone-on-ink palette, terracotta accent.
- **Role-aware content** — Featured projects lead with model metrics (AUC, precision, $ savings, scale) the way recruiters actually scan.
- **Subtle motion** — Staggered hero reveal, scroll-triggered section reveals, animated keyword marquee, hover micro-interactions.
- **Fully responsive** — Built mobile-first with a collapsible nav, fluid type, and grid-aware breakpoints.
- **Single source of truth** — All content lives in `lib/data.js`. Edit there, ship anywhere.

## Sections

1. **Hero** — Name, status, tagline, and four headline metrics.
2. **Marquee** — Rotating keyword strip of domain + tooling.
3. **About** — Intro, education, recognition / publications / patent.
4. **Selected Work** — Three featured projects (claims fraud detection, surgical risk stratification at Mayo, member churn at BCBS-AZ) plus three secondary projects.
5. **Experience** — Mayo Clinic, BCBS Arizona, ASU, GreyB, IIT Bombay.
6. **Skills** — Modeling, languages, cloud/pipelines, healthcare/BI.
7. **Contact** — Email, LinkedIn, phone, availability.

## Tech

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3** with a custom `ink` / `bone` / `rust` / `sage` palette
- **next/font** for self-hosted Google Fonts (no external requests at runtime)
- Zero environment variables — runs out of the box.

## Project structure

```
unnati-agarwal-portfolio/
├── app/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Marquee.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── lib/
│   └── data.js
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Local setup

Requires Node.js 18.17+ (Node 20 recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the site
# → http://localhost:3000
```

Other scripts:

```bash
npm run build   # Production build
npm run start   # Run the production build locally
```

## Editing content

All copy — hero metrics, projects, experience entries, skills, contact info — lives in [`lib/data.js`](./lib/data.js). Update fields there and the site re-renders without touching component files.

## Design notes

- **Color**: A warm-cream foreground (`#ebe6da`) on near-black (`#0a0a0a`), with a single terracotta accent (`#d97757`) and a sage secondary used sparingly on the second featured project.
- **Type**: Instrument Serif for display headings (its true italic does the heavy lifting). IBM Plex Sans for body. IBM Plex Mono for eyebrows and section markers.
- **Layout**: 12-column grids throughout. Section markers (`01 / Intro`, `02 / About` …) and figure references (`fig. 01`) borrow from print editorial conventions.
- **Motion**: Hero uses `animation-delay` for a one-shot staggered entrance. Subsequent sections reveal on scroll via `IntersectionObserver` (see `components/Reveal.jsx`).

## License

Personal portfolio code; content and brand belong to Unnati Agarwal.
