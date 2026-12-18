# Unified Design System — lukas-podracky.com Ecosystem

Applies to: lukas-podracky.com, about.lukas-podracky.com, draw.lukas-podracky.com (luk-draw), and luk-ai.

## Brand Personality & Visual Rules
- *Theme:* Light-mode first, kinetic minimalism ("Strava / Apple Fitness+ clarity meets Linear / Excalidraw simplicity").
- *Mood:* Crisp, fast, sporty, approachable, confident.
- *Colors:* 75–85% pure white (#FFFFFF). Depth comes from soft frost surfaces (#F6F8FC) and hairline borders (#E3E9F4), never heavy dark shadows.
- *Brand Signature:* Smooth diagonal gradient (#00C8FF -> #0066FF -> #5B2ECC) reserved ONLY for logo marks, thin avatar/accent rings, subtle hover glows, and tiny indicator bars.
- *Shapes:* Generously rounded everywhere — pill (9999px) for buttons, nav bar, and tags; 24px–28px for main bento cards; 16px for inner UI blocks and inputs.
- *Background Texture:* Optional ultra-subtle canvas dot grid (#E3E9F4 at 40–50% opacity) or faint curved SVG track arcs echoing both sports lanes and a whiteboard canvas.
- *Sports Nuance:* Use crisp tabular-nums stat tiles, dynamic ease-out/spring hover lifts (translateY(-2px) in 180ms), and pill progress/status chips. Do NOT use generic clipart sports icons.

## Design Tokens (Tailwind v4 @theme / CSS Variables)
css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-canvas: #FFFFFF;
  --color-surface: #F6F8FC;
  --color-surface-hover: #EEF3FA;
  --color-border: #E3E9F4;
  --color-ink: #070E23;
  --color-muted: #475569;
  --color-primary: #0066FF;
  --color-primary-hover: #0052CC;
  --color-primary-soft: #EAF2FF;
  --color-cyan-accent: #00C8FF;
  --color-violet-accent: #5B2ECC;

  /* Typography (load via Google Fonts) */
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-sans: "Onest", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Border Radius */
  --radius-card: 1.5rem;      /* 24px - bento cards */
  --radius-card-lg: 1.75rem;  /* 28px - hero containers */
  --radius-inner: 1rem;       /* 16px - thumbnails & inputs */
  --radius-pill: 9999px;      /* buttons, nav, badges, chips */

  /* Shadows (cool, subtle, flat-leaning) */
  --shadow-card: 0 1px 2px rgba(7, 14, 35, 0.04);
  --shadow-card-hover: 0 12px 28px -12px rgba(0, 102, 255, 0.14);
  --shadow-nav: 0 8px 24px -12px rgba(7, 14, 35, 0.08);
}


## Layout & Component Spec
- *Container:* max-w-5xl (1024px) centered, px-5 sm:px-8, generous vertical rhythm (py-16 sm:py-24).
- *Header:* Floating pill nav (sticky top-4 z-50 rounded-full bg-white/85 backdrop-blur-md border border-border px-4 py-2). Keep to max 4 items + 1 CTA pill.
- *Bento Grid:* grid grid-cols-1 md:grid-cols-12 gap-5. Cards use rounded-[24px] bg-surface border border-border p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)].
- *Buttons:*
  - Primary: rounded-full bg-primary text-white hover:bg-primary-hover px-6 py-3 font-medium.
  - Secondary: rounded-full bg-white text-ink border border-border hover:border-primary/40 hover:bg-primary-soft/50 px-6 py-3 font-medium.
- *Typography Scale:*
  - Hero H1: font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-4xl sm:text-6xl text-ink
  - Card H2: font-display font-bold tracking-[-0.02em] text-2xl text-ink
  - Body: font-sans text-base leading-relaxed text-muted max-w-[60ch]
  - Stat numbers: font-display font-extrabold tabular-nums text-3xl sm:text-4xl text-ink
  - Badges / Subdomains: font-mono text-xs font-medium tracking-wide rounded-full bg-primary-soft text-primary-hover px-3 py-1

## Copywriting Rules (Simple & Catchy)
- Headlines: *3–6 words max.* Punchy, active, zero buzzwords.
- Descriptions: *1–2 short sentences max* per card.
- Wordmark convention: lowercase bold luk- in #070E23 + app suffix (ai, draw) in #0066FF.
- Never invent bio facts, metrics, or links — use explicit TODO placeholders until real details are provided.

## Accessibility & Performance Guardrails
- Never use #00C8FF as text on white (decorative gradients/borders/icons only).
- Ensure visible :focus-visible ring (ring-2 ring-primary ring-offset-2).
- Respect prefers-reduced-motion for all hover/ so color, radius, and type stay locked in sync.
