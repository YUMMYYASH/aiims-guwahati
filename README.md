# AIIMS Guwahati — Concept Redesign

An unofficial editorial concept redesign of the AIIMS Guwahati homepage, built as a single-page static site.

**Live:** https://aiims-guwahati.vercel.app

## About

A design study using real AIIMS Guwahati content and imagery, with an oversized editorial typography system, cream/navy/AIIMS-red palette, and scroll-driven motion. This is **not** an official AIIMS Guwahati website.

- Content, names, figures and imagery belong to AIIMS Guwahati.
- The Indian flag is rendered as an SVG in the header.
- All destination links point to the official AIIMS Guwahati website.

## Care Ready

The Hospital section links to **Care Ready**, a small patient-facing game for OPD preparation.

- A five-step checklist, 20 points per step, with a 100-point readiness ring and three private badges.
- A three-question “Visit IQ” quiz with instant answer feedback and a best score.
- Progress is stored in `localStorage` under `aiims-care-ready-v1`. There is no account, leaderboard, streak or timer.
- The section is general guidance, not medical advice, and is labelled as such on the page.

## Stack

- Plain HTML, CSS and vanilla JavaScript (no build step)
- GSAP 3.12.5 + ScrollTrigger for reveals and the pinned leadership section
- Lenis for smooth scrolling
- Self-hosted Archivo and JetBrains Mono fonts

## Run locally

Serve the folder with any static server, for example:

```powershell
npx serve .
```

Then open the printed localhost URL.

## Structure

```
index.html
css/style.css
js/main.js
js/care-ready.js
assets/
  fonts/
  gallery/
  img/
  lib/
```

## Disclaimer

Unofficial concept redesign. Not affiliated with or endorsed by AIIMS Guwahati.
Content and imagery © AIIMS Guwahati.
