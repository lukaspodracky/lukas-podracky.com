# lukas-podracky.com

Hub for my apps and blog. Astro (static) + Tailwind v4, hosted on Cloudflare Workers (static assets).
Visual rules: see [`design.md`](design.md). Light and dark follow the system, or the toggle in the header.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # outputs dist/
npm test           # builds, then checks the pages
```

## Write a blog post
1. Create `src/content/blog/my-post-slug.md`:
   ```md
   ---
   title: "My post"
   description: "One sentence shown in lists and previews."
   pubDate: 2026-12-20
   tags: ["product"]
   draft: false      # true = only visible in `npm run dev`
   ---
   Write Markdown here. Images: put them in `public/blog/` and use `![alt](/blog/pic.png)`.
   ```
2. `git push` → Cloudflare rebuilds and publishes in ~1 minute. URL: `/blog/my-post-slug/`.

## Change content
| What | File |
|---|---|
| Name, headline, intro, footer links | `src/data/profile.ts` |
| App cards (add/remove/status/link) | `src/data/apps.ts` |
| Colors, fonts, radii | The luk design system, see [`design.md`](design.md) |

## Deploy (Cloudflare Workers, static assets)
Workers & Pages → `lukas-podracky-com`, connected to `lukaspodracky/lukas-podracky.com`
- Build command: `npm run build` · Deploy command: `npx wrangler deploy`
- `wrangler.jsonc` serves `dist/` as static files. Keep it: without it, Wrangler auto-configures an SSR adapter and the deploy fails.
- Custom domains (Settings → Domains & Routes): `lukas-podracky.com` and `www.lukas-podracky.com`
