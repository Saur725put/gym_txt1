# Forge Athletic — Next.js

Ported from the original static HTML/CSS/JS site.

## Structure
- `app/layout.tsx` — root layout, loads Oswald / Work Sans / JetBrains Mono via `next/font`
- `app/page.tsx` — renders `<GymLanding />`
- `app/globals.css` — all site styles (ported 1:1 from the original `<style>` block)
- `components/GymLanding.tsx` — the whole page: nav, hero, marquee, philosophy, programs, gallery, membership, testimonial, contact form, footer, sticky header, mobile menu, scroll-reveal, heat gauge
- `components/StatCounter.tsx` — the animated count-up stat used in the stats section

## Run
```bash
npm install
npm run dev
```
Then open http://localhost:3000
