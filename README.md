# Data Archipelago: book website

Static companion site for the book *Data Archipelago* by Gauthier Vasseur. Plain HTML and CSS, no build step. Served at https://data-archipelago.com (GitHub Pages, custom domain in `CNAME`).

The companion app's source lives in the book repo (`companion-app/`); `app/` here is its published copy. Book QR codes hold `https://data-archipelago.com/?r=<id>`: the home page forwards them to `app/`.

| Page | File | Reached from |
|---|---|---|
| Welcome | `index.html` | the book's back cover, search |
| TA Corner | `ta-corner.html` | QR codes in the book |
| Navigators' Lounge | `navigators-lounge.html` | QR codes in the book |
| Chart Room (subscribers) | `chart-room.html` | QR codes, menu |
| The Author | `author.html` | menu |
| Companion app (phone QR scanner) | `app/` | `?r=<id>` QR links, redirected from the home page |

## QR code links

Each note has an anchor, so one QR code opens exactly one note:

- `https://<site>/ta-corner.html#ch03` (TA note for chapter 3)
- `https://<site>/navigators-lounge.html#game-changers` (lounge, Part IV)

To add a note, copy an `<article class="note" id="...">` block, give it a new unique `id`, and point the QR code at `page.html#that-id`. Never rename an `id` once a QR code is printed.

## Editing

- Styles: `assets/css/site.css` (house palette from the book's illustrations).
- Images: `assets/img/` (copied from the book's `illustrations/`).
- Author photo: add `assets/img/gauthier.jpg` and uncomment the `<img>` in `author.html`.
- Header and footer are repeated in each page: change all five files when you edit the menu.

## Chart Room access

The sign-in form is a placeholder. GitHub Pages serves public files only, so real subscriber content must not be committed here until access control is in place (for example Cloudflare Pages with Cloudflare Access, or a membership service such as Memberstack or Outseta).

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000
