# CM Kamal Yojana – Independent Informational Portal

Independent frontend informational portal for **Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana (CM KAMAL Yojana)**, Uttar Pradesh.

## Disclaimer
This is an independent informational portal and **NOT** an official government website. Unavailable official details are explicitly marked **"Information Not Verified" / "जानकारी सत्यापित नहीं है"**.

## Features
- Bilingual UI (**Hindi** primary with instant **English** toggle)
- Full-width Hero Image & Announcement Sliders (auto-slide + touch swipe)
- Comprehensive 17-topic scheme guide in exact 19-section homepage order
- **माननीय मुख्यमंत्री श्री योगी आदित्यनाथ** portrait & filterable public-domain gallery (`GODL-India` / `CC0`) with Fullscreen Lightbox
- **CM Kamal Yojana – Video Gallery** with verified YouTube embeds & category filters
- Multi-type Live Random Ad Engine across 20 placements + Custom Ad Manager (`localStorage`) supporting Image Banners, Native Useful Cards, Text Alerts, YouTube Video Promos, Instagram Reel Ads, Sticky Mobile Bars, and HTML/AdSense Snippets

## Run Locally
Serve the project folder with any static HTTP server (for example `npx serve .` or `python -m http.server 8181`) and open `http://localhost:8181/`.


## Indian Web Compliance & Google AdSense Setup
Before deploying to production:
1. Update `js/site-config.js` with your live `siteUrl`, `contactEmail`, `grievanceEmail`, `publisherName`, and your Google AdSense `publisherId` (`ca-pub-...`) + `slots` (set `adsense.enabled: true`).
2. Update `ads.txt`, `robots.txt`, and `sitemap.xml` with your real Google AdSense Publisher ID and live domain.
3. Policy pages included for **IT Rules 2021**, **DPDP Act 2023**, and **Google AdSense**: `about.html`, `privacy-policy.html`, `terms.html`, `disclaimer.html`, and `contact.html`.
4. To access the local demo Ad Manager studio in production, append `?admanager=1` to the URL.
