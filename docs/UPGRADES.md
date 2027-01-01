# Portfolio upgrades log

## 2026-12-30 — Tope Compliance Activity Trail (live)
- New Activity Trail section: a timestamped, on-device audit log that records every change across the lab (control status and evidence changes, risks, vendors, data inventory, access reviews, backups, training, incidents, reminders, business setup, backup downloads/restores) with category filter, search, and CSV export. Included in Download backup, so a restored backup brings its trail with it. Benchmarked against Vanta/Drata: Vanta's controls export omits timestamps/history, so the trail closes that gap for small businesses — auditors sample when things changed, not just today's status.
- Service worker cache bumped to tope-compliance-v3-20261230 so offline users pick up the new version.
- Deployed in ONE batched Netlify production deploy (deploy ID 6b3534778faede2535222014, Dec 30, 2026) and verified live, including a functional test: changing control GV.RR-02 Partial -> In place wrote a dated trail entry, and changing it back wrote a second entry. No Muse attribution on the live page.
- Live: https://tope-compliance.netlify.app

## 2026-12-22 — Tope Compliance SEO / shareability upgrade (live)
- Added meta description, canonical URL, Open Graph and Twitter summary_large_image cards, and JSON-LD structured data to Tope Compliance, benchmarked against leading GRC platforms (Vanta, Drata, Secureframe) for share-ready, search-ready presentation.
- Added og-image.png (1200x630) as the social share image. The image file is live on Netlify; it is not stored in this repository because snapshot pushes here are text-only.
- Deployed in one batched Netlify production deploy (deploy ID 6b2ab18d5963f91eaffba7df, Dec 22, 2026) and verified live: homepage 200, /og-image.png 200 image/png, SEO meta tags present, app features intact.
- Live: https://tope-compliance.netlify.app

## 2027-01-01 — Tope Compliance Compliance Calendar (.ics) export (live)
- New feature in the Advanced command center's Continuous monitoring timeline: one-click download of every dated obligation in the lab (reminders, vendor reviews, restore tests, training renewals, access reviews) as a single iCalendar (.ics) file with a per-event alarm (1/3/7/14 days before, default 3), importable into Google Calendar, Apple Calendar and Outlook — so due dates alert the user in their own calendar even when the lab is closed. Overdue items are re-anchored to today with their original due date in the notes; unscheduled items (no date recorded) are counted and reported but not exported. Built entirely on-device from current records; nothing is uploaded. The download is also written to the Activity Trail. Benchmarked against Vanta/Drata/Secureframe, which notify through email/Slack integrations a small business may not have; a portable .ics is the free, no-account equivalent.
- Service worker cache bumped to tope-compliance-v4-20270101 so offline users pick up the new version.
- Deployed in ONE batched Netlify production deploy (deploy ID 6b37d01f170afbd821fa36af, Jan 1, 2027) and verified live, including a functional download test: "Calendar downloaded — 42 dated obligations, 17 overdue placed on today; 7 unscheduled items not included (no date recorded)." No Muse attribution on the live page.
- Live: https://tope-compliance.netlify.app
