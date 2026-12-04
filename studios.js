// One entry per city studio. The hub page builds a card from each, in this order.
// To add a studio: copy a block. To flip one live: set live: true, add url, art and preview.
//   art     = key art still (jpg, ~800 px wide) in art/
//   preview = short muted loop (mp4, 640 px, no audio) in art/; cut it with the ffmpeg line in HANDOFF.md
//   genres  = [name, "live" | "soon"] pairs
//   era     = "present" or "past" (Crystal War era). "past" shows a "Crystal War era" badge on the card.
//   residents = optional extra characters: [{ id, character, era, art, preview?, tagline? }, ...].
//             The card gets a pill picker; Enter opens url + "?skin=<id>". The id must match the resident's
//             key in that studio's skins.js. To move a resident to another studio, move its entry here
//             (plus its art/ files) and its skins.js entry (plus its still).
//   (alt    = the older single alternate { character, art, preview, tagline?, skin? }; still works.)
window.STUDIOS = [
  {
    city: "Bastok", character: "Elivira", era: "past", live: true,
    tagline: "Rain on the window, a mug of something warm, the lamps of Bastok glowing below.",
    url: "https://codemaverick-hub.github.io/bastok-nightshift/",
    art: "art/bastok-elivira.jpg", preview: "art/bastok-preview.mp4",
    residents: [
      { id: "ayame", era: "present", character: "Ayame", art: "art/bastok-ayame.jpg", preview: "art/bastok-ayame-preview.mp4",
           tagline: "The Metalworks' samurai off duty: a warm mug, rain on the glass, her great katana resting on the hooks." },
      { id: "adelheid", era: "past", character: "Adelheid", art: "art/bastok-adelheid.jpg", preview: "art/bastok-adelheid-preview.mp4",
           tagline: "The Scouts' scholar between missions in Bastok: notes set aside, a warm mug, rain on the glass." },
      { id: "cornelia", era: "present", character: "Cornelia", art: "art/bastok-cornelia.jpg", preview: "art/bastok-cornelia-preview.mp4",
           tagline: "President Karst's daughter at home: a red sweater, a warm mug, rain on the Bastok glass." },
    ],
    accent: "#6f8fe0",
    genres: [["Nightshift lofi", "live"], ["Iron Metal", "live"], ["After Hours jazz", "live"]],
  },
  {
    city: "Windurst", character: "Perih Vashai", era: "present", live: true,
    tagline: "A starlit treehouse, warm tea, and the windmills turning slow.",
    url: "https://codemaverick-hub.github.io/windurst-starlight/",
    art: "art/windurst-perih.jpg", preview: "art/windurst-preview.mp4",
    residents: [
      { id: "shantotto", era: "present", character: "Shantotto", art: "art/windurst-shantotto.jpg", preview: "art/windurst-shantotto-preview.mp4",
           tagline: "The great Shantotto, off duty for once: tea in the treehouse, and not one spell cast all night." },
      { id: "semih", era: "present", character: "Semih Lafihna", art: "art/windurst-semih.jpg", preview: "art/windurst-semih-preview.mp4",
           tagline: "The Star Sibyl's archer, bow on its pegs for one quiet night, tea warm in her hands." },
      { id: "starsibyl", era: "present", character: "Star Sibyl", art: "art/windurst-star-sibyl.jpg", preview: "art/windurst-star-sibyl-preview.mp4",
           tagline: "Windurst's Star Sibyl, far from Heavens Tower, reading the stars over a cup of tea." },
      { id: "apururu", era: "present", character: "Apururu", art: "art/windurst-apururu.jpg", preview: "art/windurst-apururu-preview.mp4",
           tagline: "The Minister of the Manustery takes a well-earned break: warm tea and the windmills turning slow." },
      { id: "kupipi", era: "present", character: "Kupipi", art: "art/windurst-kupipi.jpg", preview: "art/windurst-kupipi-preview.mp4",
           tagline: "The Heavens Tower's cheerful official off duty: tea, a bowl of Rolanberries, her white staff on the wall." },
      { id: "romaa", era: "past", character: "Romaa Mihgo", art: "art/windurst-romaa.jpg", preview: "art/windurst-romaa-preview.mp4",
           tagline: "The Mithran thief of the Crystal War between jobs: sword and daggers on the wall, tea by the round window." },
    ],
    accent: "#7fcf9a",
    genres: [["Starlight lofi", "live"], ["Starwood Folk", "live"], ["Moonlit Dreams ambient", "live"]],
  },
  {
    city: "San d'Oria", character: "Curilla", era: "present", live: true,
    tagline: "Candlelight, warm tea, and the cathedral spires under a full moon.",
    url: "https://codemaverick-hub.github.io/sandoria-candlelight/",
    art: "art/sandoria-curilla.jpg", preview: "art/sandoria-preview.mp4",
    residents: [
      { id: "claidie", era: "present", character: "Claidie", art: "art/sandoria-claidie.jpg", preview: "art/sandoria-claidie-preview.mp4",
           tagline: "The youngest princess of San d'Oria, slipped away from court for tea by candlelight." },
    ],
    accent: "#d9727a",
    genres: [["Candlelight lofi", "live"], ["Knightsong", "live"]],
  },
  {
    city: "Norg", character: "Lion", era: "present", live: true,
    tagline: "Lantern light in the pirates' cove, ships at rest on the moonlit water.",
    url: "https://codemaverick-hub.github.io/norg-after-hours/",
    art: "art/norg-lion.jpg", preview: "art/norg-preview.mp4",
    residents: [
      { id: "iroha", era: "present", character: "Iroha", art: "art/norg-iroha.jpg", preview: "art/norg-iroha-preview.mp4",
           tagline: "A samurai from a future that may never come, resting her katana in the pirates' cove." },
    ],
    accent: "#e0b062",
    genres: [["After Hours lofi", "live"], ["Black Tide shanties", "live"]],
  },
  {
    city: "Jeuno", character: "Lilisette", era: "present", live: true,
    tagline: "A dancer resting after the last show of the night, Ru'Lude and the airships lit up outside.",
    url: "https://codemaverick-hub.github.io/jeuno-night-arcade/",
    art: "art/jeuno-lilisette.jpg",
    residents: [
      { id: "shikareez", era: "present", character: "Shikaree Z", art: "art/jeuno-shikaree-z.jpg", preview: "art/jeuno-shikaree-z-preview.mp4",
           tagline: "A Mithran sin hunter off duty, helmet set aside, tea in hand above the lights of Jeuno." },
      { id: "lilith", era: "past", character: "Lilith", art: "art/jeuno-lilith.jpg", preview: "art/jeuno-lilith-preview.mp4",
           tagline: "Lilisette's shadow from the Crystal War era, quiet for once, watching Jeuno's lights from the window." },
    ],
    accent: "#c98ad8",
    genres: [["Night Arcade city-pop", "live"], ["Moonshade Tango", "live"]],
  },
  {
    city: "Aht Urhgan", character: "Aphmau", era: "present", live: true,
    tagline: "Chai on a palace balcony, brass lanterns, and the domes of Whitegate over a moonlit sea.",
    url: "https://codemaverick-hub.github.io/whitegate-nights/",
    art: "art/ahturhgan-aphmau.jpg", preview: "art/ahturhgan-preview.mp4",
    residents: [
      { id: "naja", era: "present", character: "Naja Salaheem", art: "art/ahturhgan-naja.jpg", preview: "art/ahturhgan-naja-preview.mp4",
           tagline: "The boss of Salaheem's Sentinels, counting the day's profits over hot chai." },
      { id: "ovjang", era: "present", character: "Ovjang", art: "art/ahturhgan-ovjang.jpg", preview: "art/ahturhgan-ovjang-preview.mp4",
           tagline: "Aphmau's little automaton off duty: tea on the cushions, Mnejing resting at her side." },
      { id: "mihli", era: "present", character: "Mihli Aliapoh", art: "art/ahturhgan-mihli.jpg", preview: "art/ahturhgan-mihli-preview.mp4",
           tagline: "The Serpent General from Tsahya at rest: chai on the balcony, her white staff laid by." },
    ],
    accent: "#e8956a",
    genres: [["Whitegate Nights lofi", "live"], ["Night Bazaar ambient", "live"]],
  },
  {
    city: "Adoulin", character: "Arciela", era: "present", live: true,
    tagline: "Frontier maps by candlelight, airships over the harbor, the great trees beyond the wall.",
    url: "https://codemaverick-hub.github.io/adoulin-frontier/",
    art: "art/adoulin-arciela.jpg", preview: "art/adoulin-preview.mp4",
    residents: [
      { id: "ingrid", era: "present", character: "Ingrid", art: "art/adoulin-ingrid.jpg", preview: "art/adoulin-ingrid-preview.mp4",
           tagline: "The Sacred Inquisitor, off duty at last: a warm mug and the harbor lights." },
      { id: "margret", era: "present", character: "Margret", art: "art/adoulin-margret.jpg", preview: "art/adoulin-margret-preview.mp4",
           tagline: "The ranger home from the frontier: bow and quiver on the hooks, tea in the old armchair." },
      { id: "amchuchu", era: "present", character: "Amchuchu", art: "art/adoulin-amchuchu.jpg", preview: "art/adoulin-amchuchu-preview.mp4",
           tagline: "The rune fencer curled up small: her great sword on the wall, rune stones on the desk." },
    ],
    accent: "#8ab8e8",
    genres: [["Frontier lofi", "live"], ["Wildlands cinematic", "live"]],
  },
  {
    city: "Tavnazia", character: "Prishe", era: "present", live: true,
    tagline: "A candlelit stone room in the Tavnazian Safehold, snow falling over the sea cliffs.",
    url: "https://codemaverick-hub.github.io/tavnazia-candlelight/",
    art: "art/tavnazia-prishe.jpg", preview: "art/tavnazia-preview.mp4",
    residents: [
      { id: "ulmia", era: "present", character: "Ulmia", art: "art/tavnazia-ulmia.jpg", preview: "art/tavnazia-ulmia-preview.mp4",
           tagline: "The Safehold's bard, humming softly as the snow falls over the sea." },
    ],
    accent: "#e8d27a",
    genres: [["Candlelight piano", "live"], ["Dawn Choir", "live"]],
  },
  {
    city: "Sky · Ru'Aun Gardens", character: "Ark Angel EV", era: "present", live: true,
    tagline: "An Ark Angel off duty: tea in a moonlit stone pavilion, waterfalls falling into a sea of clouds.",
    url: "https://codemaverick-hub.github.io/ruaun-sky-pavilion/",
    art: "art/sky-ark-angel-ev.jpg", preview: "art/sky-ark-angel-ev-preview.mp4",
    residents: [
      { id: "mr", era: "present", character: "Ark Angel MR", art: "art/sky-ark-angel-mr.jpg", preview: "art/sky-ark-angel-mr-preview.mp4",
           tagline: "The beastmaster Ark Angel off duty: her black axe by the pillar, her tiger asleep at her feet." },
    ],
    accent: "#9fc4ec",
    genres: [["Ru'Aun Sky Harp", "live"], ["Tu'Lia Nocturnes", "live"]],
  },
  {
    city: "Kazham", character: "Nanaa Mihgo", era: "present", live: true,
    tagline: "A Mithran thief off duty: a hammock on the veranda, a coconut cup, torchlight over the lagoon.",
    url: "https://codemaverick-hub.github.io/kazham-island-nights/",
    art: "art/kazham-nanaa.jpg", preview: "art/kazham-nanaa-preview.mp4",
    residents: [
      { id: "jakoh", era: "present", character: "Jakoh Wahcondalo", art: "art/kazham-jakoh.jpg", preview: "art/kazham-jakoh-preview.mp4",
           tagline: "Kazham's chieftainess at ease: a hammock, a coconut cup, the council staff on the shelf." },
    ],
    accent: "#f2a24e",
    genres: [["Island lofi", "live"], ["Rainforest ambient", "live"]],
  },
];
