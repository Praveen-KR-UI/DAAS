# AeroServe — Drone as a Service (DaaS) Website

A production-ready, premium, responsive website for a Drone as a Service company covering **Agriculture**, **Aerial Photography & Videography**, and **Industrial Surveillance & Security**.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (glassmorphism, gradient borders, animated gradient mesh)
- **Animation**: Framer Motion + GSAP
- **3D**: React Three Fiber + Three.js (interactive 3D drone with mouse tracking)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide
- **Testing**: Vitest + React Testing Library

## Features

- Fully responsive from 320px to 4K
- Dark / light mode with automatic system-theme detection
- Sticky navbar with mega menu, animated active indicator, mobile hamburger menu
- Fullscreen hero with 3D drone, particle background, and animated counters
- Interactive mission planner (industry, drone, weather, battery, altitude, camera angle → AI-generated flight path)
- ROI calculator, before/after NDVI comparison sliders, AI alerts dashboard, animated radar
- SEO: Metadata API, sitemap, robots.txt, Open Graph, Twitter Cards, JSON-LD (Organization, Service, FAQ, Breadcrumbs), canonical URLs
- Accessibility: WCAG 2.2 AA — semantic HTML, keyboard navigation, ARIA labels, visible focus, skip link, `prefers-reduced-motion` support
- Performance: code splitting, lazy-loaded 3D canvas, font optimization, standalone output

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command             | Description                    |
| ------------------- | ------------------------------ |
| `npm run dev`       | Start development server       |
| `npm run build`     | Production build               |
| `npm start`         | Serve production build         |
| `npm run lint`      | ESLint                         |
| `npm run typecheck` | TypeScript type checking       |
| `npm test`          | Run unit tests (Vitest)        |

## Environment Variables

| Variable               | Description                              | Default                        |
| ---------------------- | ---------------------------------------- | ------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (SEO, sitemap, OG)    | `https://aeroserve.example.com`|

## Project Structure

```
src/
  app/            # App Router pages (home, about, services/*, demo, contact, legal)
  components/
    layout/       # Navbar, Footer, FloatingActions, ScrollProgress
    home/         # Hero, home sections
    about/        # About page content
    services/     # Agriculture, Photography, Surveillance content
    demo/         # MissionPlanner, RoiCalculator, DemoContent
    contact/      # ContactForm (RHF + Zod), ContactExtras, FAQ
    three/        # 3D drone (React Three Fiber)
    theme/        # ThemeProvider (system-aware dark mode)
    ui/           # Reusable UI (Section, Reveal, Counter, BeforeAfter, ...)
  lib/            # Site config, schemas, FAQ data
  test/           # Vitest setup
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Docker, Vercel, and Netlify instructions.

### Quick Docker start

```bash
docker build -t aeroserve .
docker run -p 3000:3000 aeroserve
```
