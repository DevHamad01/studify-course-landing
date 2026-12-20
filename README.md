# Studify: Online Course Landing Page Template

A bright landing page for an e-learning platform, with a playful 3D illustration style, course cards, testimonials and soft scroll motion.

Built with **Next.js 16 (App Router), React 19, Tailwind CSS v4 and Lenis**.

## Features

- A hero with a sky scene, an avatar stack and a trust badge
- A partner logo marquee with masked edges
- "Why it matters" cards (Courses, Projects, Progress, Outcomes) with image tiles
- A course grid with ratings, duration and instructor, plus a featured card
- Testimonials, a "How it works" flow, a philosophy section and a large illustrated footer
- Light, reusable motion components: `Reveal`, `Parallax` and `CountUp`
- Smooth scrolling with Lenis
- Optimized images through `next/image` (AVIF/WebP) and fonts through `next/font`
- Respects `prefers-reduced-motion`

## Sections

Hero → Partners → Why It Matters → Courses → Testimonials → How It Works → Philosophy → Footer

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Smooth scroll | Lenis |
| Fonts | Poppins (headings), Inter (body) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
npx serve out    # preview the build locally
```

## Customize

- **All content** (nav links, partners, courses, testimonials): `src/data/content.ts`
- **Colours and global styles:** `src/app/globals.css`
- **Sections:** `src/components/`
- **Shared UI** (Button, Reveal, Parallax, CountUp, AvatarStack): `src/components/ui/`
- **Images:** `public/images/`. If you replace one, keep the same file name.

## Project structure

```
src/
  app/               layout, page, global styles, icon
  components/        Hero, Partners, WhyMatters, Courses, ...
  components/ui/     small reusable pieces
  data/content.ts    all page copy and data
public/images/       illustrations, avatars, course covers
```

## Deploy

The site is a static export (`output: "export"` in `next.config.ts`): `npm run build` writes the whole site to `out/`, so it runs on any static host.

**Cloudflare Pages:**

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |

It also works on Vercel and Netlify with the same build command and output folder.

**Cloudflare Workers** (Workers Builds, deploy command `npx wrangler deploy`): use build command `npm run build`. [wrangler.jsonc](wrangler.jsonc) already points Wrangler at the build folder. If your Worker has a different name, change `name` in that file to match it.
