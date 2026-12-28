# Portfolio upgrades log

## 2026-12-22 — Tope Compliance SEO / shareability upgrade (live)
- Added meta description, canonical URL, Open Graph and Twitter summary_large_image cards, and JSON-LD structured data to Tope Compliance, benchmarked against leading GRC platforms (Vanta, Drata, Secureframe) for share-ready, search-ready presentation.
- Added og-image.png (1200x630) as the social share image. The image file is live on Netlify; it is not stored in this repository because snapshot pushes here are text-only.
- Deployed in one batched Netlify production deploy (deploy ID 6b2ab18d5963f91eaffba7df, Dec 22, 2026) and verified live: homepage 200, /og-image.png 200 image/png, SEO meta tags present, app features intact.
- Live: https://tope-compliance.netlify.app

## 2026-12-28 — Tope Compliance PWA/persistence upgrade (live)
- Auto-save on device, backup/restore, offline PWA (manifest.webmanifest, sw.js). Icons/og-image are binary and not included via text push; they are live on Netlify.
- Deployed in one batched Netlify production deploy (deploy ID 6b328599f664d4ab49ffe808, Dec 28, 2026) and verified live.
- Live: https://tope-compliance.netlify.app
