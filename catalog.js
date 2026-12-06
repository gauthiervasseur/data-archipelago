/* Data Archipelago companion: the catalog.
 *
 * This is the only file you need to edit to add content.
 * Each QR code in the book points to one entry below, by its id.
 *
 * What a QR code contains (made by tools/make-qr.mjs):
 *     <baseUrl>?r=<id>          e.g. https://companion.example.com/?r=c01-vortex
 * Scanned with the phone's own camera, it opens the companion on that entry.
 * Scanned from inside the companion, it opens the entry directly.
 *
 * Fields:
 *   id      short, stable, never reused (it is printed in the book)
 *   part    P, I, II, III, IV, V or E (prologue ... epilogue and annexes)
 *   where   where the code sits in the book, shown as the card's kicker
 *   title   card title
 *   kind    figure | artifact | game | video | story | research | case | opinion | practitioner
 *   blurb   one or two sentences
 *   figure  optional: an image in figures/ shown on the card
 *   url     optional: an outside link (video, artifact, page) behind the "Open" button
 */

window.DA_CONFIG = {
  // Where the companion is hosted. Change it before printing QR codes.
  baseUrl: "https://gauthiervasseur.github.io/data-archipelago/",
};

window.DA_PARTS = [
  { id: "P",   num: "P",   label: "Prologue",       sub: "From fortresses to archipelagos" },
  { id: "I",   num: "I",   label: "Bearings",       sub: "Part I" },
  { id: "II",  num: "II",  label: "The Loop",       short: "Loop",       sub: "Part II" },
  { id: "III", num: "III", label: "The Means",      short: "Means",      sub: "Part III" },
  { id: "IV",  num: "IV",  label: "Game Changers",  short: "Changers",  sub: "Part IV" },
  { id: "V",   num: "V",   label: "Deploy & Lead",  short: "Lead",  sub: "Part V" },
  { id: "E",   num: "E",   label: "Epilogue",       sub: "Epilogue and annexes" },
];

window.DA_RESOURCES = [
  {
    id: "w-voyage", part: "P", where: "Welcome",
    title: "The voyage at a glance", kind: "figure",
    blurb: "The book as a voyage: prologue, five parts and twenty-two chapters, epilogue.",
    figure: "figures/book-voyage-v04.svg",
  },
  {
    id: "p-fortresses", part: "P", where: "Prologue · From Fortresses to Archipelagos",
    title: "From fortresses to an archipelago", kind: "figure",
    blurb: "From fortresses, spreadsheet fiefdoms that never connect, to an archipelago of connected islands.",
    figure: "figures/fortresses-to-archipelago.svg",
  },
  {
    id: "p-islands", part: "P", where: "Prologue · P.2 Form Islands and Archipelagos",
    title: "Islands, not silos", kind: "figure",
    blurb: "Islands of practice connected by shared foundations form an archipelago; a closed fortress stays outside.",
    figure: "figures/archipelago.svg",
  },
  {
    id: "c01-vortex", part: "I", where: "Chapter 1 · Face the VORTEX",
    title: "The VORTEX", kind: "figure",
    blurb: "The VORTEX swallows old certainties and spits out new tools, generated code and reshuffled roles.",
    figure: "figures/vortex.svg",
  },
  {
    id: "c02-north-star", part: "I", where: "Chapter 2 · Follow the North Star",
    title: "The North Star", kind: "figure",
    blurb: "The North Star is a triple star: Time & Sustainability, Insight and Trigger to Action.",
    figure: "figures/north-star-v04.svg",
  },
  {
    id: "c03-quadrants", part: "I", where: "Chapter 3 · Ask Bolder Questions",
    title: "Four quadrants, one gauge of daring", kind: "figure",
    blurb: "From the fishbowl of known knowns to the uncharted unknown unknowns: the further from KK, the more time, options and risk, and the more daring it takes.",
    figure: "figures/kk-four-quadrants.svg",
  },
  {
    id: "c04-swap", part: "I", where: "Chapter 4 · Swap the Matrix",
    title: "Explore, consolidate, repeat", kind: "figure",
    blurb: "The fishbowl (90, 5, 5, 0) to avoid, and the growth mindset that swaps between consolidation and exploration.",
    figure: "figures/kk-matrix-swaps.svg",
  },
  {
    id: "c05-tactical", part: "II", where: "Chapter 5 · Think TACTICALly",
    title: "The TACTICAL loop", kind: "figure",
    blurb: "The TACTICAL loop, with Ask and Act kept human.",
    figure: "figures/tactical-two-as.svg",
  },
  {
    id: "c07-dp-dial", part: "II", where: "Chapter 7 · Tune the D / P Dial",
    title: "The D / P dial", kind: "figure",
    blurb: "Deterministic and probabilistic: turning the dial along the loop.",
    figure: "figures/dp-dial-en.svg",
  },
  {
    id: "c08-sv-dial", part: "II", where: "Chapter 8 · Balance Your Sovereignty",
    title: "The S / V dial", kind: "figure",
    blurb: "The sovereignty / vassalage dial: who can switch each step off.",
    figure: "figures/sv-dial.svg",
  },
  {
    id: "c09-arsenal", part: "III", where: "Chapter 9 · Prepare Your ARSENAL",
    title: "The ARSENAL", kind: "figure",
    blurb: "Seven families of tools, each mapped to the TACTICAL stages it supports.",
    figure: "figures/arsenal.svg",
  },
  {
    id: "c10-fair", part: "III", where: "Chapter 10 · Inject Fluid Data: FAIR",
    title: "FAIR data", kind: "figure",
    blurb: "Findable, Accessible, Interoperable, Reusable: the foundation under CSV, Markdown and JSON.",
    figure: "figures/fair-cubes.svg",
  },
  {
    id: "a-game", part: "E", where: "Annex A",
    title: "TACTICAL: Beat the Vortex", kind: "game",
    blurb: "The card game built from the Annex A deck. Link coming soon.",
    url: "",
  },
];
