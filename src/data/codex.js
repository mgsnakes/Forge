/* Contenu encyclopédique — Vague 2. Textes : { fr, en }.
   Repères de lore paraphrasés d'après le wiki de Guild Wars 2. */

export const REGIONS = [
  {
    id: "kryta", glyph: "✶", tint: "#d8a64a",
    name: { fr: "Kryta", en: "Kryta" },
    capital: { fr: "Divinité", en: "Divinity's Reach" },
    race: "Humain",
    desc: {
      fr: "Dernier grand royaume humain, gouverné depuis Divinité. Forêts, marais et la cité-couronne aux six quartiers dédiés aux dieux.",
      en: "The last great human kingdom, ruled from Divinity's Reach. Forests, swamps and the crown-city of six districts dedicated to the gods.",
    },
  },
  {
    id: "ascalon", glyph: "⚔", tint: "#c0563a",
    name: { fr: "Ascalon", en: "Ascalon" },
    capital: { fr: "Cité Noire", en: "Black Citadel" },
    race: "Charr",
    desc: {
      fr: "Terres rousses jadis humaines, désormais cœur industriel des charrs. La Cité Noire est forgée d'acier et de machines de guerre.",
      en: "Red lands once human, now the charr industrial heartland. The Black Citadel is forged of steel and war machines.",
    },
  },
  {
    id: "shiverpeaks", glyph: "❄", tint: "#5fa0c0",
    name: { fr: "Pics Glacés", en: "Shiverpeaks" },
    capital: { fr: "Hoelbrak", en: "Hoelbrak" },
    race: "Norn",
    desc: {
      fr: "Chaîne de montagnes enneigées, foyer des norns. Hoelbrak s'organise autour de la Grande Loge et des lodges des Esprits de la Nature.",
      en: "A range of snow-capped mountains, home of the norn. Hoelbrak centers on the Great Lodge and the Spirits of the Wild's lodges.",
    },
  },
  {
    id: "maguuma", glyph: "❧", tint: "#6fae54",
    name: { fr: "Jungle de Maguuma", en: "Maguuma Jungle" },
    capital: { fr: "Rata Sum & Le Bosquet", en: "Rata Sum & The Grove" },
    race: "Sylvari",
    desc: {
      fr: "Jungle luxuriante abritant deux merveilles : Rata Sum, cube flottant des asuras, et Le Bosquet, cité vivante née de l'Arbre Pâle.",
      en: "A lush jungle home to two wonders: Rata Sum, the asura's floating cube, and The Grove, a living city grown from the Pale Tree.",
    },
  },
  {
    id: "orr", glyph: "☠", tint: "#6f8e50",
    name: { fr: "Orr", en: "Orr" },
    capital: { fr: "Ruines englouties", en: "Drowned ruins" },
    race: null,
    desc: {
      fr: "Ancien royaume humain englouti puis relevé corrompu par le dragon Zhaitan. Une terre maudite que le Pacte cherche à purifier.",
      en: "A former human kingdom sunk then raised corrupted by the dragon Zhaitan. A cursed land the Pact seeks to cleanse.",
    },
  },
];

export const DRAGONS = [
  {
    id: "zhaitan", glyph: "☠", tint: "#6f8e50",
    name: { fr: "Zhaitan", en: "Zhaitan" },
    element: { fr: "Mort & ombre", en: "Death & shadow" },
    desc: {
      fr: "Dragon ancien de la mort, il a relevé Orr des flots et levé des armées de morts-vivants. Premier des dragons à tomber, face au Pacte.",
      en: "Elder Dragon of death, it raised Orr from the sea and amassed undead armies. The first dragon to fall, before the Pact.",
    },
  },
  {
    id: "primordus", glyph: "🜂", tint: "#c0563a",
    name: { fr: "Primordus", en: "Primordus" },
    element: { fr: "Feu & terre", en: "Fire & earth" },
    desc: {
      fr: "Dragon ancien du feu, tapi dans les profondeurs. Son réveil a chassé les asuras vers la surface et libéré les Détraqués.",
      en: "Elder Dragon of fire, lurking in the depths. Its awakening drove the asura to the surface and unleashed the Destroyers.",
    },
  },
  {
    id: "jormag", glyph: "❄", tint: "#5fa0c0",
    name: { fr: "Jormag", en: "Jormag" },
    element: { fr: "Glace & corruption", en: "Ice & corruption" },
    desc: {
      fr: "Dragon ancien de la glace, qui murmure et corrompt par la persuasion autant que par le froid. Menace constante sur les Pics Glacés.",
      en: "Elder Dragon of ice, who whispers and corrupts by persuasion as much as by cold. A constant threat over the Shiverpeaks.",
    },
  },
  {
    id: "kralkatorrik", glyph: "✦", tint: "#7d5bc0",
    name: { fr: "Kralkatorrik", en: "Kralkatorrik" },
    element: { fr: "Cristal & Brume", en: "Crystal & Mists" },
    desc: {
      fr: "Dragon ancien du cristal, dont le souffle change la chair en pierre. Sa corruption a engendré la Branche-de-Cristal.",
      en: "Elder Dragon of crystal, whose breath turns flesh to stone. Its corruption spawned the Branded.",
    },
  },
  {
    id: "mordremoth", glyph: "❧", tint: "#6fae54",
    name: { fr: "Mordremoth", en: "Mordremoth" },
    element: { fr: "Jungle & esprit", en: "Jungle & mind" },
    desc: {
      fr: "Dragon ancien de la jungle et de l'esprit, lié aux sylvaris par un appel sombre. Sa végétation dévore tout sur son passage.",
      en: "Elder Dragon of jungle and mind, tied to the sylvari by a dark call. Its vegetation devours everything in its path.",
    },
  },
];

export const SPIRITS = [
  {
    id: "bear", glyph: "🐾", tint: "#5fa0c0",
    name: { fr: "Ours", en: "Bear" },
    domain: { fr: "Force & courage", en: "Strength & courage" },
    desc: { fr: "L'Esprit le plus vénéré des norns : il incarne la force brute et le courage de tenir bon.", en: "The most revered Spirit among norn: it embodies raw strength and the courage to stand firm." },
  },
  {
    id: "wolf", glyph: "🐺", tint: "#9a8aa0",
    name: { fr: "Loup", en: "Wolf" },
    domain: { fr: "Meute & loyauté", en: "Pack & loyalty" },
    desc: { fr: "L'Esprit du Loup enseigne la loyauté envers la meute et la force du nombre.", en: "Wolf teaches loyalty to the pack and the strength of numbers." },
  },
  {
    id: "raven", glyph: "🐦‍⬛", tint: "#7d5bc0",
    name: { fr: "Corbeau", en: "Raven" },
    domain: { fr: "Ruse & savoir", en: "Cunning & knowledge" },
    desc: { fr: "Le Corbeau incarne l'intelligence, la ruse et le savoir gagné par l'observation.", en: "Raven embodies intelligence, cunning and knowledge earned through observation." },
  },
  {
    id: "snowleopard", glyph: "🐆", tint: "#cfe8f5",
    name: { fr: "Léopard des Neiges", en: "Snow Leopard" },
    domain: { fr: "Furtivité & indépendance", en: "Stealth & independence" },
    desc: { fr: "Le Léopard des Neiges enseigne la discrétion, la patience et l'indépendance du chasseur solitaire.", en: "Snow Leopard teaches stealth, patience and the lone hunter's independence." },
  },
];

export const GODS = [
  { id: "balthazar", name: { fr: "Balthazar", en: "Balthazar" }, domain: { fr: "Dieu de la guerre et du feu", en: "God of war and fire" } },
  { id: "dwayna", name: { fr: "Dwayna", en: "Dwayna" }, domain: { fr: "Déesse de la guérison et de l'air", en: "Goddess of healing and air" } },
  { id: "grenth", name: { fr: "Grenth", en: "Grenth" }, domain: { fr: "Dieu de la mort et de la glace", en: "God of death and ice" } },
  { id: "melandru", name: { fr: "Melandru", en: "Melandru" }, domain: { fr: "Déesse de la nature et de la terre", en: "Goddess of nature and earth" } },
  { id: "kormir", name: { fr: "Kormir", en: "Kormir" }, domain: { fr: "Déesse de la vérité et du savoir", en: "Goddess of truth and knowledge" } },
  { id: "lyssa", name: { fr: "Lyssa", en: "Lyssa" }, domain: { fr: "Déesse (jumelle) de l'illusion et de l'eau", en: "Twin goddess of illusion and water" } },
];
