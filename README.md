# MODETRIX website

Next.js 15, React 19, React Three Fiber (3D), Motion (animation), Lenis (smooth scroll).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # every page is static; /api/demo/ runs on the server
npm start        # serve the build locally
```

## Where things are

- Pages: `/` (the problem, what MODETRIX is, the six products), `/studio/` and `/design/` (live products), and `/insights/`, `/fit/`, `/size/`, `/style/` (coming soon, from `app/[product]/page.tsx`; their copy is in `components/soon.ts`). When a product opens, set `live: true` in `components/products.ts` and `components/Roadmap.tsx`, add its own folder under `app/`, and remove it from `soon.ts`.
- `components/patternData.ts` real pattern outlines and flats exported from `../Design/samples` (sheath dress, UK 6-24); `components/PatternTable.tsx` is the size selector on `/design/`.
- `components/SitePage.tsx` the home section order; `app/globals.css` all styles and brand tokens: porcelain `#F4F3F0`, midnight navy `#1C2B4A` (primary and dark sections), rose clay `#C4704F` (accent); Bodoni Moda + Jost. Light sections use `:root`, dark bands add the `.dark` class.
- `components/Available.tsx` the two live products as large plates (one spread with `only`).
- `components/Roadmap.tsx` the platform section (#platform): an index of the six products; its picture follows the row.
- `components/HeroCover.tsx` the hero: the model stands in front of a giant serif word for each product and changes with it. `/?stage=1` to `/?stage=6` opens one stage paused.
- `components/HowItWorks.tsx` (on `/studio/`) pinned scroll sequence: upload, create (gold stitch wipe), sell.
- `components/FabricScene.tsx` shader that ripples the blazer photo like silk under the pointer.
- `components/StitchScene.tsx` the logo's gold cross-stitched X in 3D, in the closing wordmark.
- `public/media/` web copies of the real outputs from `../studio/outputs`. The promo film is off the site for now; its web copy is kept in `../studio/presentation/web/`.
- `static/` the earlier plain-HTML version, kept for reference.

## Before launch

- "Book a demo" opens the form at `/demo/` (`components/DemoForm.tsx`). `app/api/demo/route.ts` checks it (BotID, then `lib/demo.ts`) and saves it to the `demo_requests` table (`lib/db.ts`), which it creates on first use. Connect a Postgres database to the Vercel project so `DATABASE_URL` is set; without it the form offers the visitor an email instead.
- Questions and "tell me when it opens" go to `demo@modetrix.com` (`components/Faq.tsx`, `components/ComingSoon.tsx`).
- Set `metadataBase` in `app/layout.tsx` once the domain (e.g. modetrix.ai) is secured.
