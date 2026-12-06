# Data Archipelago · Companion

A small web app that readers install on their phone (iPhone or Android) to scan the QR codes printed in the book. Each code opens an "island": a card with the figure, a short text and, when there is one, a link (video, interactive artifact, game). Scanned islands collect in a logbook that lights up the book's parts, from Prologue to Epilogue.

It is a PWA (Progressive Web App): no App Store or Play Store. Readers open the address once, then "Add to Home Screen" (Safari: Share button; Chrome: menu). It then opens full screen with its own icon and works offline.

## Files

| File | What it is |
|---|---|
| `catalog.js` | **The content.** One entry per QR code. The only file to edit for new islands. |
| `index.html` | The app (screens, scanner, logbook). |
| `figures/` | Book illustrations shown on the cards (copied from `../illustrations`). |
| `icons/` | The book's insert icons (story, research, case study, opinion, practitioner). |
| `vendor/jsQR.js` | QR decoder, used where the phone has no built-in one (iPhone Safari). |
| `sw.js`, `manifest.webmanifest`, `app-icon*` | Offline cache, install settings, home-screen icon. |
| `tools/make-qr.mjs` | Makes the house-style QR codes to print in the book. |
| `qr/` | The generated codes (`<id>.svg`) and a test sheet (`qr/index.html`). |

## Add an island

1. Add an entry to `DA_RESOURCES` in `catalog.js` (copy an existing one; pick a new, short `id`, never reuse one).
2. If it shows a figure, copy the SVG into `figures/` and add its path to `SHELL` in `sw.js`.
3. Bump `VERSION` in `sw.js` so installed phones refresh.
4. Regenerate the codes: `cd tools && npm install && node make-qr.mjs`.

## Before printing

Set `baseUrl` in `catalog.js` to the real address, then regenerate the codes. Each code holds `<baseUrl>?r=<id>`, so:
- scanned with the phone's own camera, it opens the companion on that island (no install needed);
- scanned inside the companion, it opens the island directly.

The code is also printed under each QR in small letters, so readers without a camera can type it.

## Host it

The camera needs a secure (https) address. Any static host works: GitHub Pages, Netlify, Cloudflare Pages, or your own site. Upload the whole folder except `tools/`.

Test locally on a computer: `python3 -m http.server 8765` in this folder, then open http://127.0.0.1:8765 (the camera works on localhost). To test on a phone, use the hosted https address.
