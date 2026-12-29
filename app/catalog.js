/* Data Archipelago companion: the catalog.
 *
 * This is the only file you need to edit to add content.
 * Each barcode in the book carries one short code; this file says where that code leads.
 * Readers scan the barcodes inside the companion (Scan a code), or type the number printed under them.
 *
 * Fields:
 *   id      short name, stable, never reused (used in links: <baseUrl>?r=<id>)
 *   code    what the barcode holds: 4 digits, chapter + item (0101 = chapter 1, item 1;
 *           00xx = welcome and prologue, 90xx = annexes). Digits make the narrowest barcodes.
 *   part    P, I, II, III, IV, V or E (prologue ... epilogue and annexes)
 *   where   where the code sits in the book, shown as the card's kicker
 *   title   card title
 *   kind    figure | page | artifact | game | video | story | research | case | opinion | practitioner
 *   blurb   one or two sentences
 *   figure  optional: an image in figures/ shown on the card
 *   page    optional: a part of a page on the book website (relative to baseUrl), e.g. "ta-corner.html#ch03".
 *           The scan then goes straight to that spot instead of showing a card.
 *   url     optional: an outside link (video, artifact) behind the card's "Open" button
 *
 * Make the printable barcodes with tools/qr-maker.html (one at a time)
 * or tools/make-codes.mjs (all of them).
 */

window.DA_CONFIG = {
  // Where the companion is hosted (used for links and for pages given as "page").
  baseUrl: "https://data-archipelago.com/",
};

window.DA_PARTS = [
  { id: "P",   num: "P",   label: "Prologue",       sub: "From fortresses to archipelagos" },
  { id: "I",   num: "I",   label: "Bearings",       sub: "Part I" },
  { id: "II",  num: "II",  label: "The Means",      short: "Means",      sub: "Part II" },
  { id: "III", num: "III", label: "The Loop",       short: "Loop",       sub: "Part III" },
  { id: "IV",  num: "IV",  label: "Game Changers",  short: "Changers",  sub: "Part IV" },
  { id: "V",   num: "V",   label: "Deploy & Lead",  short: "Lead",  sub: "Part V" },
  { id: "E",   num: "E",   label: "Epilogue",       sub: "Epilogue and annexes" },
];

window.DA_RESOURCES = [
  {
    id: "w-voyage", code: "0001", part: "P", where: "Welcome",
    title: "The voyage at a glance", kind: "figure",
    blurb: "The book as a voyage: prologue, five parts and twenty-three chapters, epilogue.",
    figure: "figures/book-voyage-v05.svg",
  },
  {
    id: "p-fortresses", code: "0002", part: "P", where: "Prologue · From Fortresses to Archipelagos",
    title: "From fortresses to an archipelago", kind: "figure",
    blurb: "From fortresses, spreadsheet fiefdoms that never connect, to an archipelago of connected islands.",
    figure: "figures/fortresses-to-archipelago.svg",
  },
  {
    id: "p-islands", code: "0003", part: "P", where: "Prologue · P.2 Form Islands and Archipelagos",
    title: "Islands, not silos", kind: "figure",
    blurb: "Islands of practice connected by shared foundations form an archipelago; a closed fortress stays outside.",
    figure: "figures/archipelago.svg",
  },
  {
    id: "c01-vortex", code: "0101", part: "I", where: "Chapter 1 · Face the VORTEX",
    title: "The VORTEX", kind: "figure",
    blurb: "The VORTEX swallows old certainties and spits out new tools, generated code and reshuffled roles.",
    figure: "figures/vortex.svg",
  },
  {
    id: "c01-soundings", code: "0102", part: "I", where: "Chapter 1 · Face the VORTEX",
    title: "Soundings: Face the VORTEX", kind: "page",
    blurb: "The Soundings for Chapter 1 · Face the VORTEX, on the book website.",
    page: "soundings.html#ch01",
  },
  {
    id: "c01-forecastle", code: "0103", part: "I", where: "Chapter 1 · Face the VORTEX",
    title: "Forecastle: Face the VORTEX", kind: "page",
    blurb: "The Forecastle for Chapter 1 · Face the VORTEX, on the book website.",
    page: "ta-corner.html#ch01",
  },
  {
    id: "c02-north-star", code: "0201", part: "I", where: "Chapter 2 · Follow the North Star",
    title: "The North Star", kind: "figure",
    blurb: "The North Star is a triple star: Time & Sustainability, Insight and Trigger to Action.",
    figure: "figures/north-star-v04.svg",
  },
  {
    id: "c02-soundings", code: "0202", part: "I", where: "Chapter 2 · Follow the North Star",
    title: "Soundings: Follow the North Star", kind: "page",
    blurb: "The Soundings for Chapter 2 · Follow the North Star, on the book website.",
    page: "soundings.html#ch02",
  },
  {
    id: "c02-soundings-oppezzo-talk", code: "0203", part: "I", where: "Chapter 2 · Follow the North Star",
    title: "Soundings · Oppezzo talk: Follow the North Star", kind: "page",
    blurb: "Marily Oppezzo's TEDxStanford talk, Take Your Thoughts for a Walk: why walking opens the mind. The source, in the Soundings.",
    page: "soundings.html#oppezzo-ted",
  },
  {
    id: "c03-quadrants", code: "0301", part: "I", where: "Chapter 3 · Ask Bolder Questions",
    title: "Four quadrants, one gauge of daring", kind: "figure",
    blurb: "From the fishbowl of known knowns to the uncharted unknown unknowns: the further from KK, the more time, options and risk, and the more daring it takes.",
    figure: "figures/kk-four-quadrants.svg",
  },
  {
    id: "c03-ta-corner", code: "0302", part: "I", where: "Chapter 3 · Ask Bolder Questions",
    title: "Forecastle: Ask Bolder Questions", kind: "page",
    blurb: "The Forecastle for Chapter 3: the teaching assistant's exercise, on the book website.",
    page: "ta-corner.html#ch03",
  },
  {
    id: "c03-lounge", code: "0303", part: "I", where: "Chapter 3 · Ask Bolder Questions",
    title: "Navigators' Lounge: Bearings", kind: "page",
    blurb: "The Navigators' Lounge for Part I, Bearings, on the book website.",
    page: "navigators-lounge.html#bearings",
  },
  {
    id: "c04-swap", code: "0401", part: "I", where: "Chapter 4 · Swap the Matrix",
    title: "Explore, consolidate, repeat", kind: "figure",
    blurb: "The fishbowl (90, 5, 5, 0) to avoid, and the growth mindset that swaps between consolidation and exploration.",
    figure: "figures/kk-matrix-swaps.svg",
  },
  {
    id: "c05-tactical", code: "0501", part: "III", where: "Chapter 8 · Think TACTICALly",
    title: "The TACTICAL loop", kind: "figure",
    blurb: "The TACTICAL loop, with Ask and Act kept human.",
    figure: "figures/tactical-two-as.svg",
  },
  {
    id: "c05-ta-corner", code: "0502", part: "III", where: "Chapter 8 · Think TACTICALly",
    title: "Forecastle: Think TACTICALly", kind: "page",
    blurb: "The Forecastle for Chapter 8 · Think TACTICALly, on the book website.",
    page: "ta-corner.html#ch05",
  },
  {
    id: "c05-navigators-lounge", code: "0503", part: "III", where: "Chapter 8 · Think TACTICALly",
    title: "Navigators' Lounge: Think TACTICALly", kind: "page",
    blurb: "The Navigators' Lounge for Chapter 8 · Think TACTICALly, on the book website.",
    page: "navigators-lounge.html#loop",
  },
  {
    id: "c07-dp-dial", code: "0701", part: "III", where: "Chapter 10 · Tune the D / P Dial",
    title: "The D / P dial", kind: "figure",
    blurb: "Deterministic and probabilistic: turning the dial along the loop.",
    figure: "figures/dp-dial-en.svg",
  },
  {
    id: "c07-soundings-model-degradation", code: "0702", part: "II", where: "Chapter 7 · The two new dimensions to assess our ARSENAL",
    title: "Soundings · Model degradation: The two new dimensions to assess our ARSENAL", kind: "page",
    blurb: "Why AI models seem to degrade before a new release: the source, on the book website.",
    page: "soundings.html#model-degradation",
  },
  {
    id: "c08-sv-dial", code: "0801", part: "III", where: "Chapter 11 · Balance Your Sovereignty",
    title: "The S / V dial", kind: "figure",
    blurb: "The sovereignty / vassalage dial: who can switch each step off.",
    figure: "figures/sv-dial.svg",
  },
  {
    id: "c09-arsenal", code: "0901", part: "II", where: "Chapter 5 · Seize Your ARSENAL",
    title: "The ARSENAL", kind: "figure",
    blurb: "Seven families of tools, each mapped to the TACTICAL stages it supports.",
    figure: "figures/arsenal.svg",
  },
  {
    id: "c10-fair", code: "1001", part: "II", where: "Chapter 6 · Inject Fluid Data: FAIR",
    title: "FAIR data", kind: "figure",
    blurb: "Findable, Accessible, Interoperable, Reusable: the foundation under CSV, Markdown and JSON.",
    figure: "figures/fair-cubes.svg",
  },
  {
    id: "a-game", code: "9001", part: "E", where: "Annex A",
    title: "TACTICAL: Beat the Vortex", kind: "game",
    blurb: "The card game built from the Annex A deck. Link coming soon.",
    url: "",
  },
  {
    id: "c04-fc-when-a-generous-expert-speaks-st", code: "0402", part: "I", where: "Chapter 4 · Swap the Matrix",
    title: "Forecastle: When a Generous Expert Speaks, Stop Talking", kind: "page",
    blurb: "Gauthier Vasseur, captain, in the Forecastle.",
    page: "ta-corner.html#ch04-when-a-generous-expert-speaks-st",
  },
  {
    id: "c05-navigators-lounge-ml-met", code: "0504", part: "III", where: "Chapter 8 · Think TACTICALly",
    title: "Navigators' Lounge · ML metrics: Think TACTICALly", kind: "page",
    blurb: "The Navigators' Lounge · ML metrics for Chapter 8 · Think TACTICALly, on the book website.",
    page: "navigators-lounge.html#ml-metrics",
  },
  {
    id: "c05-navigators-lounge-how-ml", code: "0505", part: "III", where: "Chapter 8 · Think TACTICALly",
    title: "Navigators' Lounge · How ML works: Think TACTICALly", kind: "page",
    blurb: "The Navigators' Lounge · How ML works for Chapter 8 · Think TACTICALly, on the book website.",
    page: "navigators-lounge.html#ml-how",
  },
  {
    id: "c02-fc-intrinsic-data-quality-four-chec", code: "0204", part: "I", where: "Chapter 2 · Follow the North Star",
    title: "Forecastle: Intrinsic Data Quality: Four Checks Before Any Insight", kind: "page",
    blurb: "Gauthier Vasseur, captain, in the Forecastle.",
    page: "ta-corner.html#ch02-intrinsic-data-quality-four-chec",
  },
  {
    id: "c06-fc-when-sources-don-t-match-normali", code: "0601", part: "III", where: "Chapter 9 · Physiognomy of the TACTICAL Steps",
    title: "Forecastle: When Sources Don't Match: Normalize, Then Reconcile", kind: "page",
    blurb: "Gauthier Vasseur, captain, in the Forecastle.",
    page: "ta-corner.html#ch06-when-sources-don-t-match-normali",
  },
  {
    id: "c06-fc-the-token-tax", code: "0602", part: "II", where: "Chapter 6 · Inject Fluid Data",
    title: "Forecastle: The Token Tax: What Ten Questions Really Cost", kind: "page",
    blurb: "Gauthier Vasseur, captain, in the Forecastle.",
    page: "ta-corner.html#ch06-the-token-tax-what-ten-questions",
  },
];
