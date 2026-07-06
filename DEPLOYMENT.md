# Deployment Guide

Set `NEXT_PUBLIC_SITE_URL` to your production domain in every environment so canonical URLs, the sitemap, and Open Graph tags resolve correctly.

## Vercel (recommended)

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Next.js** (auto-detected). No custom build settings needed.
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`.
4. Deploy. Every push to `main` triggers a production deployment; PRs get preview URLs.

## Netlify

1. Import the repository at [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build` — Netlify's Next.js runtime is auto-enabled.
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`.
4. Deploy.

## Docker

The project uses Next.js `standalone` output for a small production image.

```bash
docker build -t aeroserve .
docker run -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=https://yourdomain.com aeroserve
```

> Note: `NEXT_PUBLIC_*` variables are inlined at build time. For a different
> domain, pass it as a build argument instead:
>
> ```bash
> docker build --build-arg NEXT_PUBLIC_SITE_URL=https://yourdomain.com -t aeroserve .
> ```

To use the build arg, add these two lines near the top of the builder stage in the Dockerfile:

```dockerfile
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
```

## Self-hosted (Node)

```bash
npm ci
npm run build
npm start   # serves on port 3000
```

Put a reverse proxy (nginx/Caddy) in front for TLS and compression.

## Post-deploy checklist

- [ ] `https://yourdomain.com/sitemap.xml` and `/robots.txt` resolve
- [ ] Open Graph preview looks correct (test with a link-preview tool)
- [ ] Lighthouse: Performance / SEO / Accessibility / Best Practices > 95
- [ ] Contact form validation works on mobile and desktop
