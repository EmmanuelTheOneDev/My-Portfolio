# My-Portfolio

Personal portfolio for **Emmanuel Oyewale**, Backend and Software Engineer (Java, Python, JavaScript), Lagos, Nigeria.

Live: https://emmanuel-oyewale-portfolio.vercel.app

## Structure

`Main/` contains a self-contained static site (HTML, CSS, vanilla JS, SVG favicon, portrait image) with no build step or runtime dependencies.

- `Main/index.html` — Hero (with portrait), Work, About, Toolkit, Contact
- `Main/styles.css` — design tokens, responsive layout, CSS project cover mockups, motion
- `Main/script.js` — scroll reveals, magnetic/tilt/spotlight interactions, route wipe, nav state, toolkit accordion, motion toggle
- `Main/assets/emmanuel-professional.jpg` — professional studio portrait derived from `D:\Pictures\WhatsApp\WhatsApp Image 2025-09-19 at 03.15.31_9bffee1b.jpg` using AI foreground segmentation (U2-Net), dark studio backdrop replacement, color grading and a 4:5 head and shoulders crop.
- `Main/assets/type/` — self-hosted Rubik (display and body) and IBM Plex Mono (code) woff2 files, no external font requests
- `Main/favicon.svg` — EO mark

## Design sources

- Overall feel: kinetic editorial dark portfolio (`dual-mode-portfolio.vercel.app`), oversized display type, italic serif accents, lime-highlight CTAs.
- Motion and interaction patterns adapted from the four deployed builds documented in `C:\Users\HP\Desktop\Projects\Research\Website-Design-Implementations.md`:
  - **AMAGIFTY**: magnetic buttons, pointer tilt, spotlight, route wipe, capability checks
  - **TONLAR**: staggered fade-rise hero, hairline rules, editorial numerals
  - **ANONYMOUS**: IntersectionObserver reveals, capability-gated motion
  - **Schedulo**: drifting ambient blobs, springy hover feel, reduced-motion respect
- Content from `Emmanuel_Oyediran_CV(latest).pdf` and the four live deployments: Schedulo, AMAGIFTY, TONLAR, Anonymous.

## Contact flow

All "Let's talk" buttons open a WhatsApp direct message to **07077507446** (`https://wa.me/2347077507446`). Email, LinkedIn and GitHub links are also available in About and Contact.

## Preview locally

```powershell
cd Main
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Vercel

Import this repository in Vercel with **Root Directory** set to `Main`, framework preset **Other** (static), no build command, output directory `.`.

Accessibility: motion is disabled when `prefers-reduced-motion: reduce` is set, and a `Motion: on/off` toggle in the footer lets visitors override it. The toolkit accordion and mobile menu are keyboard accessible.
