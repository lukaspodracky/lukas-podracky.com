# lukas-podracky.com

Hub for my apps and blog. Astro (static) + Tailwind v4, hosted on Cloudflare Workers (static assets).
Visual rules: see [Design](#design). Light and dark follow the system, or the toggle in the header.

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
| Colors, fonts, radii | The luk design system, see [Design](#design) |

## Design
The site follows the luk design system. Its manual, colours and Figma links live in the separate `luk-design-system` project. The older `design.md` in this folder is out of date.
- `src/styles/luk/` is copied from there. Do not edit it here. To update it:
  ```bash
  python3 ../luk-design-system/scripts/sync_tokens.py src/styles/luk --tailwind
  ```
- Use roles such as `text-muted` or `bg-surface`, never fixed colours. `npm test` checks this.
- Look at every change in light and dark.

## Deploy (Cloudflare Workers, static assets)
Workers & Pages → `lukas-podracky-com`, connected to `lukaspodracky/lukas-podracky.com`
- Build command: `npm run build` · Deploy command: `npx wrangler deploy`
- `wrangler.jsonc` serves `dist/` as static files. Keep it: without it, Wrangler auto-configures an SSR adapter and the deploy fails.
- Custom domains (Settings → Domains & Routes): `lukas-podracky.com` and `www.lukas-podracky.com`
