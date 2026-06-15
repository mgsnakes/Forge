/* Quiz « Quelle race / profession es-tu ? » — données bilingues.
   Chaque réponse attribue des points à des races et/ou professions.
   Purement ludique, basé sur le lore (tempérament des peuples). */

export const QUIZ_QUESTIONS = [
  {
    id: "q1",
    q: { fr: "Face à un problème, tu...", en: "Faced with a problem, you..." },
    options: [
      { label: { fr: "Fonces, on verra bien", en: "Charge in, we'll see" }, races: { Charr: 2, Norn: 2 }, profs: { Guerrier: 2, Voleur: 1 } },
      { label: { fr: "L'analyses sous tous les angles", en: "Analyze it from all angles" }, races: { Asura: 3 }, profs: { Ingénieur: 2, Envoûteur: 1 } },
      { label: { fr: "Écoutes ton intuition", en: "Trust your intuition" }, races: { Sylvari: 3 }, profs: { Rôdeur: 1, Gardien: 1 } },
      { label: { fr: "Cherches un compromis diplomatique", en: "Seek a diplomatic compromise" }, races: { Humain: 2 }, profs: { Gardien: 2 } },
    ],
  },
  {
    id: "q2",
    q: { fr: "Ton idéal de vie, c'est...", en: "Your life ideal is..." },
    options: [
      { label: { fr: "La gloire et la légende", en: "Glory and legend" }, races: { Norn: 3 }, profs: { Guerrier: 2 } },
      { label: { fr: "Le savoir et l'innovation", en: "Knowledge and innovation" }, races: { Asura: 3 }, profs: { Ingénieur: 2, Élémentaliste: 1 } },
      { label: { fr: "L'honneur et le devoir", en: "Honor and duty" }, races: { Charr: 2, Humain: 2 }, profs: { Gardien: 2, Guerrier: 1 } },
      { label: { fr: "L'harmonie et la découverte", en: "Harmony and discovery" }, races: { Sylvari: 3 }, profs: { Rôdeur: 2, Druide: 1 } },
    ],
  },
  {
    id: "q3",
    q: { fr: "En groupe, tu es plutôt...", en: "In a group, you tend to be..." },
    options: [
      { label: { fr: "Celui qui protège les autres", en: "The one who protects others" }, races: { Humain: 1, Charr: 1 }, profs: { Gardien: 3 } },
      { label: { fr: "Celui qui frappe en premier", en: "The one who strikes first" }, races: { Charr: 2, Norn: 1 }, profs: { Guerrier: 2, Voleur: 2 } },
      { label: { fr: "Celui qui manigance dans l'ombre", en: "The one scheming in the shadows" }, races: { Asura: 1 }, profs: { Voleur: 2, Envoûteur: 2, Nécromant: 1 } },
      { label: { fr: "Celui qui soutient et soigne", en: "The one who supports and heals" }, races: { Sylvari: 1, Humain: 1 }, profs: { Rôdeur: 1, Gardien: 1, Élémentaliste: 1 } },
    ],
  },
  {
    id: "q4",
    q: { fr: "Ton élément de prédilection ?", en: "Your favorite element?" },
    options: [
      { label: { fr: "Le feu et la foudre", en: "Fire and lightning" }, races: { Charr: 1 }, profs: { Élémentaliste: 3 } },
      { label: { fr: "La nature et les bêtes", en: "Nature and beasts" }, races: { Norn: 1, Sylvari: 2 }, profs: { Rôdeur: 3 } },
      { label: { fr: "L'esprit et l'illusion", en: "Mind and illusion" }, races: { Asura: 2 }, profs: { Envoûteur: 3 } },
      { label: { fr: "La mort et les ombres", en: "Death and shadows" }, races: { Charr: 1 }, profs: { Nécromant: 3, Voleur: 1 } },
    ],
  },
  {
    id: "q5",
    q: { fr: "On te décrirait comme...", en: "People would describe you as..." },
    options: [
      { label: { fr: "Fier et tenace", en: "Proud and tenacious" }, races: { Charr: 2, Norn: 2 }, profs: { Guerrier: 2 } },
      { label: { fr: "Brillant et sûr de toi", en: "Brilliant and self-assured" }, races: { Asura: 3 }, profs: { Ingénieur: 1, Envoûteur: 1 } },
      { label: { fr: "Curieux et idéaliste", en: "Curious and idealistic" }, races: { Sylvari: 3 }, profs: { Rôdeur: 1 } },
      { label: { fr: "Posé et loyal", en: "Composed and loyal" }, races: { Humain: 2 }, profs: { Gardien: 2, Revenant: 1 } },
    ],
  },
];

// Données de comparaison des races (foyer, monture, tempérament) — bilingue.
export const RACE_COMPARE = [
  { id: "Humain", idEn: "Human", home: { fr: "Divinité (Kryta)", en: "Divinity's Reach (Kryta)" },
    trait: { fr: "Polyvalents, résilients, attachés aux Six Dieux", en: "Versatile, resilient, devoted to the Six Gods" } },
  { id: "Charr", idEn: "Charr", home: { fr: "Cité Noire (Ascalon)", en: "Black Citadel (Ascalon)" },
    trait: { fr: "Martiaux, industriels, organisés en légions", en: "Martial, industrial, organized into legions" } },
  { id: "Norn", idEn: "Norn", home: { fr: "Hoelbrak (Pics Glacés)", en: "Hoelbrak (Shiverpeaks)" },
    trait: { fr: "Géants fiers, métamorphes, en quête de légende", en: "Proud giants, shapeshifters, seeking legend" } },
  { id: "Asura", idEn: "Asura", home: { fr: "Rata Sum (Maguuma)", en: "Rata Sum (Maguuma)" },
    trait: { fr: "Petits génies de l'Alchimie Éternelle", en: "Tiny geniuses of the Eternal Alchemy" } },
  { id: "Sylvari", idEn: "Sylvari", home: { fr: "Le Bosquet (Maguuma)", en: "The Grove (Maguuma)" },
    trait: { fr: "Nés de l'Arbre Pâle, curieux et oniriques", en: "Born of the Pale Tree, curious and dreamlike" } },
];
