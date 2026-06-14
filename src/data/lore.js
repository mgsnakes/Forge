/* Fiches encyclopédiques par race, bilingues. Textes : { fr, en }. */
export const RACE_LORE = {
  Humain: {
    color: "#d8a64a", glyph: "✶", home: "Kryta", idEn: "Human",
    tagline: { fr: "Héritiers des royaumes déchus", en: "Heirs of fallen kingdoms" },
    intro: {
      fr: "Jadis maîtres de la Tyrie, les humains ont vu leurs royaumes s'effondrer les uns après les autres — Ascalon ravagée, Orr engloutie, l'Élona asservie. Kryta demeure leur dernier grand bastion. Leur diversité de noms reflète ces origines éclatées.",
      en: "Once masters of Tyria, humans watched their kingdoms fall one by one — Ascalon ravaged, Orr drowned, Elona enslaved. Kryta remains their last great bastion. Their variety of names reflects these scattered origins.",
    },
    convention: {
      fr: "Prénom et nom proviennent d'une même culture. Les Krytans portent des noms européens ; les Ascaloniens, des noms nord-européens et germaniques ; les Canthans, des noms est-asiatiques ; les Eloniens, des noms arabes, hébreux ou persans.",
      en: "First and last names come from the same culture. Krytans bear European names; Ascalonians, North-European and Germanic ones; Canthans, East-Asian ones; Elonians, Arabic, Hebrew or Persian ones.",
    },
    examples: ["Logan Thackeray", "Anise", "Kasmeer Meade", "Marjory Delaqua", "Jennah"],
  },
  Charr: {
    color: "#c0563a", glyph: "⚔", home: "Cité Noire", idEn: "Charr",
    tagline: { fr: "Forgés par la guerre", en: "Forged by war" },
    intro: {
      fr: "Société martiale et industrielle, les charrs vivent et meurent pour leur warband — l'unité de combat qui remplace la famille de sang. Quatre Hautes Légions structurent leur civilisation : Fer, Sang, Cendres et Flammes.",
      en: "A martial, industrial society, the charr live and die for their warband — the combat unit that replaces blood family. Four High Legions structure their civilization: Iron, Blood, Ash and Flame.",
    },
    convention: {
      fr: "Prénom romain ou grec, puis nom de famille en deux parties : le nom de la warband (ex. « Fierce ») et un mot lié au rôle (ex. « shot »). Iron, Blood et Ash signalent la légion.",
      en: "A Roman or Greek first name, then a two-part surname: the warband name (e.g. \u201cFierce\u201d) and a role-related word (e.g. \u201cshot\u201d). Iron, Blood and Ash signal the legion.",
    },
    examples: ["Rytlock Brimstone", "Almorra Soulkeeper", "Smodur the Unflinching", "Bangar Ruinbringer", "Crecia Stoneglow"],
  },
  Norn: {
    color: "#5fa0c0", glyph: "❄", home: "Hoelbrak", idEn: "Norn",
    tagline: { fr: "Bâtisseurs de légendes", en: "Builders of legends" },
    intro: {
      fr: "Géants des Pics Glacés capables de prendre forme animale, les norns vénèrent les Esprits de la Nature et placent l'exploit personnel au-dessus de tout. Chaque norn cherche à inscrire son nom dans la légende.",
      en: "Giants of the Shiverpeaks able to take animal form, the norn revere the Spirits of the Wild and prize personal glory above all. Each norn seeks to write their name into legend.",
    },
    convention: {
      fr: "Prénom nordique ou viking. Le nom de famille relève soit de la vénération des ancêtres (filiation en -sson / -sdottir, ou -kin), soit d'un surnom descriptif gagné par un haut fait (« Cliffstrider », « the Hunter »).",
      en: "A Nordic or Viking first name. The surname is either ancestor veneration (filiation in -sson / -sdottir, or -kin), or a descriptive nickname earned by a deed (\u201cCliffstrider\u201d, \u201cthe Hunter\u201d).",
    },
    examples: ["Eir Stegalkin", "Braham Eirsson", "Knut Whitebear", "Borje the Sun Chaser", "Jora"],
  },
  Asura: {
    color: "#9d7ad0", glyph: "◈", home: "Rata Sum", idEn: "Asura",
    tagline: { fr: "La magnificence concentrée", en: "Magnificence, concentrated" },
    intro: {
      fr: "Petits, brillants et insupportablement sûrs d'eux, les asuras manient l'Alchimie Éternelle et la technologie magique mieux que quiconque. Ils s'organisent en krewes de recherche.",
      en: "Small, brilliant and insufferably sure of themselves, the asura wield the Eternal Alchemy and magical technology better than anyone. They organize into research krewes.",
    },
    convention: {
      fr: "Nom unique, court (une ou deux syllabes), comportant souvent une paire de lettres doublées. Les noms féminins tendent à finir par une voyelle, les masculins par une consonne. Un intitulé de poste, krewe ou honorifique précède parfois le nom personnel.",
      en: "A single, short name (one or two syllables), often with a doubled pair of letters. Female names tend to end in a vowel, male names in a consonant. A job title, krewe or honorific sometimes precedes the personal name.",
    },
    examples: ["Zojja", "Snaff", "Vekk", "Gixx", "Taimi", "Oola"],
  },
  Sylvari: {
    color: "#6fae54", glyph: "❧", home: "Bosquet", idEn: "Sylvari",
    tagline: { fr: "Rêveurs nés de l'Arbre", en: "Dreamers born of the Tree" },
    intro: {
      fr: "Les plus jeunes des peuples : nés de l'Arbre Pâle, les sylvaris émergent adultes du Rêve des Rêves, porteurs d'une sagesse onirique et d'une curiosité d'enfant. Leur cycle d'éveil colore leur tempérament.",
      en: "The youngest of the peoples: born of the Pale Tree, the sylvari emerge as adults from the Dream of Dreams, bearing dreamlike wisdom and childlike curiosity. Their cycle of awakening colors their temperament.",
    },
    convention: {
      fr: "Nom celte, gallois ou irlandais, le plus souvent sans nom de famille. Beaucoup ajoutent leur cycle d'éveil comme second nom (« of Dusk »). Certains adoptent un schéma proche des asuras : un titre suivi d'un nom personnel.",
      en: "A Celtic, Welsh or Irish name, most often without a surname. Many add their cycle of awakening as a second name (\u201cof Dusk\u201d). Some adopt a scheme close to the asura: a title followed by a personal name.",
    },
    examples: ["Caithe", "Trahearne", "Niamh", "Canach", "Aife", "Riannoc"],
  },
};
export const LORE_RACES = Object.keys(RACE_LORE);
