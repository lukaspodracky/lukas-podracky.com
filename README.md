# lukas-podracky.com

Hub for my apps and blog. Astro (static) + Tailwind v4, hosted on Cloudflare Pages.
Visual rules: [`design.md`](design.md) — tokens are mirrored in `src/styles/global.css`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # outputs dist/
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
| Colors, fonts, radii | `src/styles/global.css` (keep `design.md` in sync) |

## Deploy (Cloudflare Pages)
Workers & Pages → Create → Pages → Connect to Git → `lukaspodracky/lukas-podracky.com`
- Framework preset: **Astro** · Build command: `npm run build` · Output: `dist`
- Env var: `NODE_VERSION = 24`
- Custom domains: `lukas-podracky.com` and `www.lukas-podracky.com`
