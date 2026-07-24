# Akmal Hakimi · Personal Portfolio

My personal portfolio website: a single-page, responsive site showcasing my background, skills, projects, education, and achievements as a software engineering student.

Built as a static/SSG Next.js app so it loads fast and deploys cleanly with zero configuration.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide
- **Fonts:** Fraunces (display), Inter (body), JetBrains Mono (labels) via `next/font`
- **Deployment:** Vercel

## Features

- Single-page scroll layout with anchor navigation
- Light / dark mode with no flash on load and system-preference detection
- Subtle scroll-reveal animations (respects `prefers-reduced-motion`)
- Fully responsive, mobile-first design
- Semantic HTML, SEO meta tags, Open Graph image, JSON-LD structured data, sitemap & robots
- All content driven from a single data file for easy editing

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # lint the project
```

## Editing Content

All site content lives in a single file: **`data/resume.ts`**. Update the values there (profile, skills, projects, education, achievements, availability, contact links) and the whole site updates. You shouldn't need to touch the component code for normal content changes.

## Resume & Photo Files

There are **two copies** of the resume and profile photo, and they serve different purposes:

- **`/docs`** holds the source-of-truth reference copies: `resume.pdf`, the original photo (`profile-source.png`), and the background-removed cutout used on the site (`profile-cutout.png`). Keep these as the master versions.
- **`/public`** holds the servable copies (`resume.pdf`, `profile.png`). Only files inside `/public` are actually served by Next.js, so the site links to these. The "Download Resume" button and the hero photo both point here.

> **Important:** If you ever replace your resume or photo, update **both** locations: drop the new file in `/docs` (your master copy) **and** in `/public` (so the live site uses it). The hero photo is a transparent PNG cutout, so a new photo needs its background removed before it goes in `/public/profile.png`.

## Deployment

This project runs on Vercel with zero configuration.

**Option A: Git + Vercel dashboard**

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep all defaults and click **Deploy**.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel
```

Follow the prompts. Run `vercel --prod` to promote a deployment to production.

### Optional environment variable

Set `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://yourdomain.com`) so the canonical URL, sitemap, and social link previews use the correct address. If unset, a sensible default is used.

## License

Released under the MIT License.
