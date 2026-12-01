// One entry per city studio. The hub page builds a card from each, in this order.
// To add a studio: copy a block. To flip one live: set live: true, add url, art and preview.
//   art     = key art still (jpg, ~800 px wide) in art/
//   preview = short muted loop (mp4, 640 px, no audio) in art/; cut it with the ffmpeg line in HANDOFF.md
//   genres  = [name, "live" | "soon"] pairs
//   alt     = optional alternate character (skin): { character, art, preview, tagline?, skin? }.
//             The card gets a toggle; Enter opens url + "?skin=alt" (or alt.skin).
window.STUDIOS = [
  {
    city: "Bastok", character: "Elivira", live: true,
    tagline: "Rain on the window, a mug of something warm, the lamps of Bastok glowing below.",
    url: "https://codemaverick-hub.github.io/bastok-nightshift/",
    art: "art/bastok-elivira.jpg", preview: "art/bastok-preview.mp4",
    alt: { character: "Ayame", art: "art/bastok-ayame.jpg", preview: "art/bastok-ayame-preview.mp4",
           tagline: "The Metalworks' samurai off duty: a warm mug, rain on the glass, the musket left on its hooks." },
    accent: "#6f8fe0",
    genres: [["Nightshift lofi", "live"], ["Iron Metal", "live"], ["After Hours jazz", "live"]],
  },
  {
    city: "Windurst", character: "Perih Vashai", live: true,
    tagline: "A starlit treehouse, warm tea, and the windmills turning slow.",
    url: "https://codemaverick-hub.github.io/windurst-starlight/",
    art: "art/windurst-perih.jpg", preview: "art/windurst-preview.mp4",
    alt: { character: "Shantotto", art: "art/windurst-shantotto.jpg", preview: "art/windurst-shantotto-preview.mp4",
           tagline: "The great Shantotto, off duty for once: tea in the treehouse, and not one spell cast all night." },
    accent: "#7fcf9a",
    genres: [["Starlight lofi", "live"], ["Starwood Folk", "live"], ["Moonlit Dreams ambient", "live"]],
  },
  {
    city: "San d'Oria", character: "Curilla", live: true,
    tagline: "Candlelight, warm tea, and the cathedral spires under a full moon.",
    url: "https://codemaverick-hub.github.io/sandoria-candlelight/",
    art: "art/sandoria-curilla.jpg", preview: "art/sandoria-preview.mp4",
    alt: { character: "Claidie", art: "art/sandoria-claidie.jpg", preview: "art/sandoria-claidie-preview.mp4",
           tagline: "The youngest princess of San d'Oria, slipped away from court for tea by candlelight." },
    accent: "#d9727a",
    genres: [["Candlelight lofi", "live"], ["Knightsong", "live"]],
  },
  {
    city: "Norg", character: "Lion", live: true,
    tagline: "Lantern light in the pirates' cove, ships at rest on the moonlit water.",
    url: "https://codemaverick-hub.github.io/norg-after-hours/",
    art: "art/norg-lion.jpg", preview: "art/norg-preview.mp4",
    accent: "#e0b062",
    genres: [["After Hours lofi", "live"], ["Black Tide shanties", "live"]],
  },
  {
    city: "Jeuno", character: "Lilisette", live: true,
    tagline: "A dancer resting after the last show of the night, Ru'Lude and the airships lit up outside.",
    url: "https://codemaverick-hub.github.io/jeuno-night-arcade/",
    art: "art/jeuno-lilisette.jpg",
    alt: { character: "Shikaree Z", art: "art/jeuno-shikaree-z.jpg", preview: "art/jeuno-shikaree-z-preview.mp4",
           tagline: "A Mithran sin hunter off duty, helmet set aside, tea in hand above the lights of Jeuno." },
    accent: "#c98ad8",
    genres: [["Night Arcade city-pop", "live"], ["Moonshade Tango", "live"]],
  },
  {
    city: "Aht Urhgan", character: "Aphmau", live: true,
    tagline: "Chai on a palace balcony, brass lanterns, and the domes of Whitegate over a moonlit sea.",
    url: "https://codemaverick-hub.github.io/whitegate-nights/",
    art: "art/ahturhgan-aphmau.jpg", preview: "art/ahturhgan-preview.mp4",
    alt: { character: "Naja Salaheem", art: "art/ahturhgan-naja.jpg", preview: "art/ahturhgan-naja-preview.mp4",
           tagline: "The boss of Salaheem's Sentinels, counting the day's profits over hot chai." },
    accent: "#e8956a",
    genres: [["Whitegate Nights lofi", "live"], ["Night Bazaar ambient", "live"]],
  },
  {
    city: "Adoulin", character: "Arciela", live: true,
    tagline: "Frontier maps by candlelight, airships over the harbor, the great trees beyond the wall.",
    url: "https://codemaverick-hub.github.io/adoulin-frontier/",
    art: "art/adoulin-arciela.jpg", preview: "art/adoulin-preview.mp4",
    alt: { character: "Ingrid", art: "art/adoulin-ingrid.jpg", preview: "art/adoulin-ingrid-preview.mp4",
           tagline: "The Sacred Inquisitor, off duty at last: a warm mug and the harbor lights." },
    accent: "#8ab8e8",
    genres: [["Frontier lofi", "live"], ["Wildlands cinematic", "live"]],
  },
  {
    city: "Tavnazia", character: "Prishe", live: true,
    tagline: "A candlelit stone room in the Tavnazian Safehold, snow falling over the sea cliffs.",
    url: "https://codemaverick-hub.github.io/tavnazia-candlelight/",
    art: "art/tavnazia-prishe.jpg", preview: "art/tavnazia-preview.mp4",
    alt: { character: "Ulmia", art: "art/tavnazia-ulmia.jpg", preview: "art/tavnazia-ulmia-preview.mp4",
           tagline: "The Safehold's bard, humming softly as the snow falls over the sea." },
    accent: "#e8d27a",
    genres: [["Candlelight piano", "live"], ["Dawn Choir", "live"]],
  },
];
