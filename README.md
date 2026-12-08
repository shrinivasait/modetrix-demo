# MODETRIX website

Next.js 15 (static export), React 19, React Three Fiber (3D), Motion (animation), Lenis (smooth scroll).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out, deploy anywhere (Vercel, Netlify, S3, nginx)
npm start        # serve ./out locally
```

## Where things are

- `app/page.tsx` the section order; `app/globals.css` all styles and brand tokens: porcelain `#F5F1EA`, midnight navy `#1C2B4A` (primary and dark sections), rose clay `#C4704F` (accent); Bodoni Moda + Instrument Sans. Light sections use `:root`, dark bands add the `.dark` class.
- `components/Roadmap.tsx` the platform section (#platform): six products, Studio available now, the rest "Coming soon".
- `components/Hero.tsx` the platform hero: the six products (Design, Insights, Studio, Fit, Size, Style) as live cards around an arched portrait where Studio sews real looks onto the model, joined by one stitched ring.
- `components/HowItWorks.tsx` pinned scroll sequence: upload, generate (gold stitch wipe), sell.
- `components/FabricScene.tsx` shader that ripples the gown photo like silk under the pointer.
- `components/StitchScene.tsx` the logo's gold cross-stitched X in 3D, in the closing wordmark.
- `public/media/` web copies of the real outputs from `../studio/outputs` and the promo film (`modetrix-studio-film.mp4`, 10.7 MB, from `MODETRIX_Studio_UK_female_Courtney.mp4`).
- `static/` the earlier plain-HTML version, kept for reference.

## Hero versions

The same site with a different hero on each route, to compare:

- `/` (default) the cover hero, same as `/v5/` (`components/HeroCover.tsx`)
- `/v0/` platform hub: six product cards around the live Studio arch (`components/Hero.tsx`), the earlier default
- `/v1/` lookbook wall: columns of on-model photos behind a centred headline and product pills (`components/HeroLookbook.tsx`)
- `/v2/` cinematic: dark navy hero, drifting rows of photos, the six products as stops on a glowing thread (`components/HeroCinema.tsx`)
- `/v3/` 3D folding screen: six photo leaves, one per product, standing on a polished floor with their reflections; the active leaf unfolds with its name and a small live interface, the camera follows the pointer, and Studio sews its look on (`components/HeroEditorial.tsx`, `components/ScreenScene.tsx`)
- `/v4/` platform: dark hero with the live MODETRIX workspace; one garment moves through Design, Insights, Studio, Fit, Size and Style in the collection table while a preview shows each stage (`components/HeroPlatform.tsx`; `?stage=1`-`6` opens one stage paused)
- `/v5/` cover: a magazine-cover hero; the model stands in front of a giant serif word for each product (Design, Forecast, Photograph, Try on, Size, Style) and changes with it: line sketch, stitched into the photo, tried on over a shopper's own clothes, measured, styled (`components/HeroCover.tsx`; figures cut out with Studio's human parser; `?stage=1`-`6` opens one stage paused)

Every route uses `components/SitePage.tsx` for the rest of the page.

## Before launch

- "Book a demo" opens `mailto:hello@modetrix.example`: replace with the real address or a booking link (`components/ui.tsx`, `DEMO`; and `components/Faq.tsx`).
- Set `metadataBase` in `app/layout.tsx` once the domain (e.g. modetrix.ai) is secured.
