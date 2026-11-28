# GolfSimSpecs

Static Astro site for https://golfsimspecs.com, deployed on Cloudflare Pages from `main`.

## Structure
- `src/content/guides/*.md`: articles (frontmatter: title, h1, description, hub, dates, takeaways, faqs, sources, related). Set `draft: true` to hide.
- `src/pages/[hub]/`: hub pages and article template; custom tools live in `src/pages/<hub>/`.
- `src/data/site.ts`: site settings (GA4 / Clarity IDs, author, hubs).
- `public/_redirects`: affiliate `/go/<brand>` redirects.
- `scripts/indexnow.mjs` + `.github/workflows/indexnow.yml`: pings IndexNow after each push to main.

## Commands
- `npm install`
- `npm run dev`
- `npm run build` (output in `dist/`)

## Editorial rules
- Facts come from manufacturer spec sheets, setup manuals and published space requirements, listed in `sources`.
- No invented hands-on testing claims.
- Answer-first: 40–60 word direct answer under each H2.
- Update `updated:` only when the content is genuinely reviewed.
