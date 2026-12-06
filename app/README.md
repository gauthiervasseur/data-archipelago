# Data Archipelago · Companion

A small web app that readers install on their phone (iPhone or Android) to scan the barcodes printed in the book. Each barcode holds a short number (0101 = chapter 1, item 1). The companion looks it up in the catalog and either opens an "island" card (figure, short text, link) or goes straight to a specific part of a page on the site. Scanned islands collect in a logbook that lights up the book's parts, from Prologue to Epilogue.

It is a PWA (Progressive Web App): no App Store or Play Store. Readers open the address once, then "Add to Home Screen" (Safari: Share button; Chrome: menu). It then opens full screen with its own icon and works offline.

## Files

| File | What it is |
|---|---|
| `catalog.js` | **The content.** One entry per barcode: its number and where it leads. The only file to edit. |
| `index.html` | The app (screens, scanner, logbook). |
| `figures/` | Book illustrations shown on the cards (copied from `../illustrations`). |
| `icons/` | The book's insert icons (story, research, case study, opinion, practitioner). |
| `vendor/zxing.min.js` | Barcode reader, loaded only on phones without a built-in one (iPhone). |
| `sw.js`, `manifest.webmanifest`, `app-icon*` | Offline cache, install settings, home-screen icon. |
| `codes/` | Print-ready barcodes for every catalog entry, and a test sheet (`codes/index.html`). |
| `tools/code-maker.html` | **The barcode maker** (open it in your browser on the Mac). |
| `tools/make-codes.mjs` | Remakes all of `codes/` from the catalog: `node tools/make-codes.mjs`. |
| `tools/publish.sh` | Puts the app online in `app/` of the site repo, leaving the website untouched: `sh tools/publish.sh "what changed"`. |

## Make a barcode

Open `tools/code-maker.html` (double-click it, or drag it into your browser). Three choices:

- **An island card**: an entry already in the catalog. Pick it, download the SVG.
- **A part of a page**: pick the page and the part (it can list the page's headings), give a title. The maker suggests the next free number for the chapter and gives you the catalog entry to paste into `catalog.js`.
- **A passage**: the same, but it lands on a sentence you paste, highlighted, without any anchor in the page.

Every barcode is read back automatically before you download it, and the maker warns if it is printed too small. Barcodes made of 4 digits print about 23 mm wide.

Then publish: `sh tools/publish.sh "Add barcode 0102"`. Bump `VERSION` in `sw.js` when you change the app or the figures, so installed phones refresh.

Because a barcode only holds a number, the site address is not printed in the book: you can change host or domain later without reprinting anything.

## Host it

The camera needs a secure (https) address. Any static host works: GitHub Pages, Netlify, Cloudflare Pages, or your own site. `tools/publish.sh` puts the app in the `app/` folder of the public repo (served at https://data-archipelago.com/app/) and never touches the book website at the root.

Test locally on a computer: `python3 -m http.server 8765` in this folder, then open http://127.0.0.1:8765 (the camera works on localhost). To test on a phone, use the hosted https address.
