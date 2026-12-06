# Data Archipelago: book website

Static companion site for the book *Data Archipelago* by Gauthier Vasseur. Plain HTML and CSS, no build step. Served at https://data-archipelago.com (GitHub Pages, custom domain in `CNAME`).

The companion app's source lives in the book repo (`companion-app/`); `app/` here is its published copy. Publish it with `sh companion-app/tools/publish.sh`, which replaces `app/` only and never touches the website. Links of the form `https://data-archipelago.com/?r=<id>` are forwarded from the home page to `app/`.

| Page | File | Reached from |
|---|---|---|
| Welcome | `index.html` | the book's back cover, search |
| Forecastle (was TA Corner) | `ta-corner.html` | barcodes in the book |
| Navigators' Lounge | `navigators-lounge.html` | barcodes in the book |
| Chart Room (subscribers) | `chart-room.html` | QR codes, menu |
| The Author | `author.html` | menu |
| Companion app (phone barcode scanner) | `app/` | `?r=<id>` QR links, redirected from the home page |

## Links from barcodes (via the companion)

Each note has an anchor, so a companion catalog entry with `page: "ta-corner.html#ch03"` opens exactly one note:

- `https://<site>/ta-corner.html#ch03` (TA note for chapter 3)
- `https://<site>/navigators-lounge.html#game-changers` (lounge, Part IV)

To add a note, copy an `<article class="note" id="...">` block, give it a new unique `id`, and add a catalog entry pointing to `page.html#that-id`. Never rename an `id` once its barcode is printed.

## Editing

- Styles: `assets/css/site.css` (house palette from the book's illustrations).
- Images: `assets/img/` (copied from the book's `illustrations/`).
- Author photo: `assets/img/gauthier.jpg` (800 x 1000, 4:5).
- Header and footer are repeated in each page: change all five files when you edit the menu.

## Chart Room access

The sign-in form is a placeholder. GitHub Pages serves public files only, so real subscriber content must not be committed here until access control is in place (for example Cloudflare Pages with Cloudflare Access, or a membership service such as Memberstack or Outseta).

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000

## After editing site.css or site.js

Run `sh tools/stamp-assets.sh` before committing. It adds a fingerprint (`?v=…`) to the stylesheet and script links in every page, so visitors get the new version at once instead of a cached copy. The page builders (Inside, Regatta, Soundings) copy the stamp from index.html.
