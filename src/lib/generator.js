/* ════════════════════════════════════════════════════════════════════
   GÉNÉRATEUR — logique pure, sans dépendance à React.
   ════════════════════════════════════════════════════════════════════ */
import {
  CHARR, NORN, ASURA, SYLVARI, HUMAN, HUMAN_ETHNIES, RACES,
  LEGION_LABEL,
} from "../data/races.js";

const rand = (a) => a[Math.floor(Math.random() * a.length)];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// "douce" = sans lettres dures ; "dure" = au moins une.
const HARD = /[kxz]|gr|dr|rd|gn|rr|ck|th/i;
const matchSound = (n, s) => (s === "Toutes" ? true : s === "Dure" ? HARD.test(n) : !HARD.test(n));

function genCharr(sex, legionPref, sound) {
  for (let i = 0; i < 60; i++) {
    const first = rand(CHARR[sex]);
    let wb;
    if (legionPref === "_free") wb = rand(CHARR.warbands.filter((w) => !LEGION_LABEL[w]));
    else if (legionPref) wb = legionPref;
    else wb = rand(CHARR.warbands);
    const role = rand(CHARR.roles.filter((r) => r.toLowerCase() !== wb.toLowerCase()));
    const last = `${wb}${role}`;
    if (!matchSound(first + last, sound)) continue;
    const lg = LEGION_LABEL[wb];
    return {
      first, last,
      detail: lg ? `Warband « ${wb} » · ${lg}` : `Warband « ${wb} » (indépendante)`,
      meaning: `Prénom romain. Nom = warband « ${wb} »${lg ? ` (${lg})` : ""} + rôle « ${role} ».`,
    };
  }
  return null;
}

function genNorn(sex, sound) {
  for (let i = 0; i < 60; i++) {
    const first = rand(NORN[sex]);
    const roll = Math.random();
    let last, detail, meaning;
    if (roll < 0.5) {
      const p = rand(NORN.parents.filter((x) => x !== first));
      const suf = sex === "F" ? "sdottir" : "sson";
      last = p + suf;
      detail = `${sex === "F" ? "Matronyme" : "Patronyme"} · enfant de ${p}`;
      meaning = `Prénom nordique. « ${last} » = ${sex === "F" ? "fille" : "fils"} de ${p} (filiation non héréditaire).`;
    } else if (roll < 0.8) {
      last = rand(NORN.deeds);
      detail = "Surnom d'exploit";
      meaning = `Prénom nordique. « ${last} » est un surnom gagné par un haut fait.`;
    } else {
      last = rand(NORN.titles);
      detail = "Titre personnel";
      meaning = `Prénom nordique. « ${last} » est un titre adopté pour coller à sa légende.`;
    }
    if (!matchSound(first + last, sound)) continue;
    return { first, last, detail, meaning };
  }
  return null;
}

function genAsura(sex, sound) {
  for (let i = 0; i < 60; i++) {
    let name, dbl = null;
    // 50/50 : nom de la banque étendue, ou construction procédurale par syllabes.
    if (Math.random() < 0.5 && ASURA.names[sex].length) {
      name = rand(ASURA.names[sex]);
    } else {
      dbl = rand(ASURA.midDouble);
      name = rand(ASURA.onset).toLowerCase() + rand(ASURA.vowel) + dbl +
        (sex === "F" ? rand(ASURA.tailF) : rand(ASURA.tailM));
      name = cap(name);
    }
    if (!matchSound(name, sound)) continue;
    const hon = Math.random() > 0.5;
    const last = hon ? rand(ASURA.honorific) : "";
    return {
      first: name, last, lastIsLoose: true,
      detail: hon ? `Honorifique : ${last}` : "Nom unique (krewe non déclarée)",
      meaning: `Nom court asura${dbl ? ` à double consonne (« ${dbl} »)` : ""}, finale ${sex === "F" ? "vocalique (féminin)" : "consonantique (masculin)"}.${hon ? ` Honorifique : « ${last} ».` : ""}`,
    };
  }
  return null;
}

function genSylvari(sex, sound) {
  for (let i = 0; i < 60; i++) {
    const first = rand(SYLVARI[sex]);
    if (!matchSound(first, sound)) continue;
    if (Math.random() > 0.55) {
      const c = rand(SYLVARI.cycles);
      const fr = { "of Dawn": "Aube", "of Noon": "Midi", "of Dusk": "Crépuscule", "of Night": "Nuit" }[c];
      return { first, last: c, lastIsLoose: true, detail: `Cycle d'éveil : ${fr}`, meaning: `Nom celte. « ${c} » = cycle d'éveil (${fr}).` };
    }
    return { first, last: "", detail: "Nom unique (sans nom de famille)", meaning: "Nom celte unique, sans nom de famille — usage le plus courant." };
  }
  return null;
}

function genHuman(sex, ethniePref, sound) {
  for (let i = 0; i < 60; i++) {
    const ethnie = ethniePref && ethniePref !== "Aléatoire" ? ethniePref : rand(HUMAN_ETHNIES);
    const e = HUMAN[ethnie];
    const first = rand(e[sex]);
    const last = rand(e.last);
    if (!matchSound(first + last, sound)) continue;
    const o = { Krytan: "européenne", Ascalonien: "nord-européenne", Canthan: "est-asiatique", Elonien: "arabo-moyen-orientale" }[ethnie];
    return { first, last, detail: `Ethnie : ${ethnie}`, meaning: `Prénom et nom de lignée ${o} (${ethnie}), même culture krytanaise.` };
  }
  return null;
}

function assemble(b, fmt) {
  if (fmt === "first") return b.first;
  if (fmt === "last") return !b.last || b.lastIsLoose ? b.first : b.last;
  return b.last ? `${b.first} ${b.last}` : b.first;
}

/** Génère un nom unique selon les options, ou null si la sonorité bloque tout. */
export function generateOne(o) {
  const r = o.race === "Aléatoire" ? rand(RACES) : o.race;
  const s = o.sex === "Aléatoire" ? rand(["M", "F"]) : o.sex;
  let b = null;
  if (r === "Charr") b = genCharr(s, o.legion, o.sound);
  else if (r === "Norn") b = genNorn(s, o.sound);
  else if (r === "Asura") b = genAsura(s, o.sound);
  else if (r === "Sylvari") b = genSylvari(s, o.sound);
  else b = genHuman(s, o.ethnie, o.sound);
  if (!b) return null;
  const full = assemble(b, o.format);
  // Filtres avancés optionnels
  if (o.initial && o.initial !== "Toutes" && full[0]?.toUpperCase() !== o.initial) return null;
  if (o.maxLen && full.length > o.maxLen) return null;
  if (o.minLen && full.length < o.minLen) return null;
  return {
    id: Math.random().toString(36).slice(2),
    full, detail: b.detail, meaning: b.meaning, race: r, sex: s,
  };
}

/** Génère un lot de `count` noms uniques. `avoid` = Set de noms déjà vus (anti-répétition). */
export function generateBatch(o, count, avoid) {
  const out = [];
  const seen = new Set();
  for (let i = 0; i < count * 30 && out.length < count; i++) {
    const n = generateOne(o);
    if (!n) continue;
    if (seen.has(n.full)) continue;
    if (avoid && avoid.has(n.full)) continue;
    seen.add(n.full);
    out.push(n);
  }
  // Repli : si l'anti-répétition assèche trop, on autorise les déjà-vus
  if (out.length < count) {
    for (let i = 0; i < count * 30 && out.length < count; i++) {
      const n = generateOne(o);
      if (!n || seen.has(n.full)) continue;
      seen.add(n.full); out.push(n);
    }
  }
  return out;
}

/* ════════════════ WARBAND CHARR COMPLÈTE ════════════════
   Une warband partage le même nom de warband ; chaque membre a un prénom
   romain et un rôle distinct. Le thème teinte les rôles (cohérence). */

// Palettes de rôles par thème. Les thèmes "légion" sont alignés sur les
// quatre Hautes Légions ; les autres sont des spécialités de warband.
const WARBAND_THEMES = {
  "Légion de Fer": { prefix: "Iron", roles: ["blade", "shield", "ward", "gear", "bolt", "hammer", "wall", "anvil", "forge", "rivet", "plate", "spark", "bulwark", "vise", "clamp"] },
  "Légion de Sang": { prefix: "Blood", roles: ["fang", "gore", "maul", "rend", "claw", "fury", "carver", "render", "ripper", "savage", "bane", "render", "slayer", "render", "butcher"] },
  "Légion des Cendres": { prefix: "Ash", roles: ["shade", "shadow", "stalker", "shiv", "creep", "whisper", "veil", "snare", "dagger", "silence", "phantom", "cinder", "smoke", "dusk"] },
  "Légion des Flammes": { prefix: "Flame", roles: ["flame", "ember", "ash", "pyre", "blaze", "scorch", "char", "cinder", "burn", "fury", "kindle", "smolder", "wrath", "brand"] },
  "Chasse": { prefix: null, roles: ["hunt", "track", "snare", "fang", "claw", "stalker", "mane", "pelt", "hide", "tail", "scar", "stripe", "tracker", "trap", "prowl"] },
  "Tempête": { prefix: null, roles: ["storm", "bolt", "spark", "frost", "thunder", "gale", "squall", "surge", "shock", "tempest", "rime", "sleet", "wind", "crash"] },
  "Ombre": { prefix: null, roles: ["shade", "shadow", "veil", "creep", "whisper", "silence", "dusk", "phantom", "shiv", "snare", "mist", "gloom", "stalker", "dagger"] },
  "Carnage": { prefix: null, roles: ["gore", "maul", "rend", "bane", "doom", "carver", "ripper", "savage", "butcher", "slayer", "render", "wreck", "ruin", "crush"] },
};
export const WARBAND_THEME_LIST = Object.keys(WARBAND_THEMES);
const WARBAND_RANKS = ["Tribun (primus)", "Légionnaire", "Légionnaire", "Soldat", "Soldat", "Soldat", "Soldat", "Soldat"];

export function generateWarband(o) {
  const size = o.size || 6;
  const legionPref = o.legion;

  // Choix du thème : explicite, sinon déduit de la légion, sinon aléatoire.
  let theme = o.theme && o.theme !== "Aléatoire" ? o.theme : null;
  if (!theme) {
    if (legionPref && LEGION_LABEL[legionPref]) theme = LEGION_LABEL[legionPref];
    else theme = rand(WARBAND_THEME_LIST);
  }
  const themeData = WARBAND_THEMES[theme] || null;

  // Nom de warband : imposé par le thème de légion, sinon selon la légion
  // demandée, sinon aléatoire.
  let wb;
  if (themeData && themeData.prefix) wb = themeData.prefix;
  else if (legionPref === "_free") wb = rand(CHARR.warbands.filter((w) => !LEGION_LABEL[w]));
  else if (legionPref) wb = legionPref;
  else wb = rand(CHARR.warbands);
  const legion = LEGION_LABEL[wb];

  // Pool de rôles : majoritairement le thème, un peu du pool général.
  const themeRoles = themeData ? themeData.roles : CHARR.roles;
  const pickRole = () =>
    (Math.random() < 0.78 ? rand(themeRoles) : rand(CHARR.roles)).toLowerCase();

  const usedRoles = new Set();
  const usedFirst = new Set();
  const members = [];
  for (let m = 0; m < size; m++) {
    const sex = rand(["M", "F"]);
    let first, role, guard = 0;
    do { first = rand(CHARR[sex]); } while (usedFirst.has(first) && guard++ < 30);
    guard = 0;
    do { role = pickRole(); }
    while ((usedRoles.has(role) || role === wb.toLowerCase()) && guard++ < 40);
    usedFirst.add(first); usedRoles.add(role);
    members.push({
      id: Math.random().toString(36).slice(2),
      full: `${first} ${wb}${role}`,
      rank: WARBAND_RANKS[m] || "Soldat",
      sex,
    });
  }
  return { warband: wb, legion, theme, members };
}

/* ════════════════ NOM DE GUILDE ════════════════
   Banques par thème + structures variées + tag paramétrable. */
const GUILD_ADJ = {
  Martial: ["Iron", "Steel", "Crimson", "Burning", "Shattered", "Bloodbound", "Vengeful", "Unbroken", "Relentless", "Savage", "Brazen", "Wrathful", "Hardened", "Battleborn", "Warforged", "Ironclad", "Merciless", "Dauntless", "Unyielding", "Fearless", "Stalwart", "Grim", "Bloodsworn", "Adamant", "Indomitable", "Vanguard", "Stormforged", "Bronze", "Scarred"],
  Mystique: ["Arcane", "Astral", "Ethereal", "Veiled", "Whispering", "Shrouded", "Mystic", "Phantom", "Spectral", "Eldritch", "Twilight", "Moonlit", "Starbound", "Dreaming", "Enchanted", "Unseen", "Fated", "Runic", "Celestial", "Voidtouched", "Glimmering", "Hallowed", "Wraithbound", "Sunken", "Echoing"],
  Noble: ["Radiant", "Golden", "Exalted", "Sovereign", "Imperial", "Eternal", "Resplendent", "Gilded", "Ascendant", "Valiant", "Honored", "Majestic", "Regal", "Glorious", "Luminous", "Crowned", "Illustrious", "Venerable", "Pristine", "Highborn"],
  Sombre: ["Black", "Ashen", "Cursed", "Forsaken", "Fallen", "Withered", "Hollow", "Bleak", "Dread", "Sinister", "Obsidian", "Nightfall", "Bloodred", "Doomed", "Rotting", "Plagued", "Mournful", "Vile", "Tainted", "Ravenous", "Umbral", "Funeral"],
  Nature: ["Verdant", "Thornbound", "Wildgrown", "Bloomfall", "Emerald", "Ancient", "Mossy", "Sylvan", "Rootbound", "Tidal", "Stormcalled", "Frostbitten", "Sunlit", "Earthen", "Bramblewood", "Grovekeeper", "Windswept", "Riverborn", "Wolfblood", "Bearhide"],
  "Érudit": ["Enlightened", "Inquisitive", "Empirical", "Theoretical", "Boundless", "Lucid", "Methodical", "Ingenious", "Calibrated", "Recursive", "Quantum", "Synthetic", "Analytical", "Astute", "Perpetual", "Infinite", "Precise", "Distilled"],
};
const GUILD_NOUN = {
  Martial: ["Vanguard", "Legion", "Phalanx", "Spears", "Blades", "Bastion", "Wardens", "Reckoning", "Crusade", "Onslaught", "Battalion", "Banner", "Shields", "Fangs", "Hammers", "Brigade", "Sentinels", "Warhost", "Conquest", "Bulwark", "Talons"],
  Mystique: ["Covenant", "Conclave", "Circle", "Veil", "Oracle", "Mysteries", "Enigma", "Coven", "Seers", "Whispers", "Communion", "Rite", "Aether", "Cabal", "Convergence", "Eclipse", "Vision", "Reverie", "Sanctum", "Spire"],
  Noble: ["Order", "Crown", "Court", "Dominion", "Sovereignty", "Throne", "Aegis", "Ascendancy", "Concord", "Realm", "Dynasty", "Standard", "Accord", "Heralds", "Regency", "Pact", "Lineage", "Banner"],
  Sombre: ["Shroud", "Grave", "Reckoning", "Requiem", "Doom", "Plague", "Ruin", "Wake", "Curse", "Abyss", "Maw", "Hollow", "Dirge", "Gallows", "Carrion", "Nightmare", "Tomb", "Famine", "Scourge"],
  Nature: ["Grove", "Roots", "Wilds", "Pack", "Thicket", "Bloom", "Tide", "Storm", "Hollow", "Den", "Warren", "Canopy", "Briar", "Verge", "Hunt", "Wardens", "Seedlings", "Glade"],
  "Érudit": ["Collective", "Initiative", "Synthesis", "Equation", "Theorem", "Inquiry", "Compendium", "Krewe", "Symposium", "Index", "Paradigm", "Construct", "Codex", "Hypothesis", "Apparatus"],
};
const GUILD_OF = ["of the Mists", "of Tyria", "of Ascalon", "of the Dragon", "of the Pact", "of Orr", "of the Eternal Alchemy", "of the Six", "of the Wilds", "of Dawn", "of the Deep", "of the Throne", "of Kryta", "of the Frost", "of Embers", "of the Forgotten", "of the Vigil", "of the Sunspear", "of the Pale Tree", "of Dusk", "of the Ley Lines", "of the Wyrm", "of the Stoneheart", "of the Mistwalkers"];
const GUILD_SINGLE = ["Aegis", "Nemesis", "Apex", "Vortex", "Requiem", "Solstice", "Equinox", "Paragon", "Vesper", "Oblivion", "Sovereign", "Wyrmfall", "Stormcrown", "Ironheart", "Doomsayer", "Voidcaller", "Sunreaver", "Frostmourn", "Bloodmoon", "Emberfall", "Nightshade", "Direwood", "Thornveil", "Grimward", "Ashfall", "Starfall", "Duskborne", "Wraithgate", "Bonereaper", "Stormveil"];
export const GUILD_THEMES = Object.keys(GUILD_ADJ);

/* ─── Banques françaises (mapping index par index avec les banques EN) ─── */
const GUILD_ADJ_FR = {
  Martial: ["de Fer", "d'Acier", "Cramoisi", "Ardent", "Brisé", "Lié par le Sang", "Vengeur", "Inébranlable", "Implacable", "Sauvage", "Effronté", "Courroucé", "Endurci", "Né de la Guerre", "Forgé en Guerre", "Bardé de Fer", "Impitoyable", "Intrépide", "Inflexible", "Sans Peur", "Vaillant", "Sombre", "Juré du Sang", "Tenace", "Indomptable", "d'Avant-garde", "Forgé par la Tempête", "de Bronze", "Balafré"],
  Mystique: ["Arcanique", "Astral", "Éthéré", "Voilé", "Murmurant", "Enténébré", "Mystique", "Fantôme", "Spectral", "Sinistre", "Crépusculaire", "Lunaire", "Lié aux Étoiles", "Songeur", "Enchanté", "Invisible", "Marqué par le Destin", "Runique", "Céleste", "Touché par le Vide", "Scintillant", "Sacré", "Lié aux Spectres", "Englouti", "en Écho"],
  Noble: ["Radieux", "Doré", "Exalté", "Souverain", "Impérial", "Éternel", "Resplendissant", "Doré à l'Or Fin", "Ascendant", "Valeureux", "Honoré", "Majestueux", "Royal", "Glorieux", "Lumineux", "Couronné", "Illustre", "Vénérable", "Immaculé", "de Haute Naissance"],
  Sombre: ["Noir", "Cendré", "Maudit", "Abandonné", "Déchu", "Flétri", "Creux", "Morne", "d'Effroi", "Sinistre", "d'Obsidienne", "du Crépuscule", "Rouge Sang", "Condamné", "Putréfié", "Pestiféré", "Funèbre", "Vil", "Corrompu", "Vorace", "de l'Ombre", "Funéraire"],
  Nature: ["Verdoyant", "Cerné d'Épines", "Sauvageon", "de Floraison", "Émeraude", "Ancien", "Moussu", "Sylvestre", "Enraciné", "des Marées", "Appelé par la Tempête", "Mordu par le Givre", "Ensoleillé", "de Terre", "de Ronciers", "Gardien du Bosquet", "Balayé par le Vent", "Né de la Rivière", "Sang-de-Loup", "Peau-d'Ours"],
  Érudit: ["Éclairé", "Curieux", "Empirique", "Théorique", "Sans Limites", "Lucide", "Méthodique", "Ingénieux", "Calibré", "Récursif", "Quantique", "Synthétique", "Analytique", "Astucieux", "Perpétuel", "Infini", "Précis", "Distillé"],
};
const GUILD_NOUN_FR = {
  Martial: ["Avant-garde", "Légion", "Phalange", "Lances", "Lames", "Bastion", "Gardiens", "Châtiment", "Croisade", "Assaut", "Bataillon", "Bannière", "Boucliers", "Crocs", "Marteaux", "Brigade", "Sentinelles", "Ost", "Conquête", "Rempart", "Serres"],
  Mystique: ["Alliance", "Conclave", "Cercle", "Voile", "Oracle", "Mystères", "Énigme", "Cabale", "Voyants", "Murmures", "Communion", "Rite", "Éther", "Coterie", "Convergence", "Éclipse", "Vision", "Rêverie", "Sanctuaire", "Flèche"],
  Noble: ["Ordre", "Couronne", "Cour", "Domination", "Souveraineté", "Trône", "Égide", "Ascendance", "Concorde", "Royaume", "Dynastie", "Étendard", "Accord", "Hérauts", "Régence", "Pacte", "Lignée", "Bannière"],
  Sombre: ["Linceul", "Tombe", "Châtiment", "Requiem", "Fléau", "Peste", "Ruine", "Sillage", "Malédiction", "Abîme", "Gueule", "Creux", "Complainte", "Gibet", "Charogne", "Cauchemar", "Caveau", "Famine", "Calamité"],
  Nature: ["Bosquet", "Racines", "Étendues", "Meute", "Fourré", "Floraison", "Marée", "Tempête", "Creux", "Tanière", "Terrier", "Canopée", "Ronce", "Lisière", "Chasse", "Gardiens", "Pousses", "Clairière"],
  Érudit: ["Collectif", "Initiative", "Synthèse", "Équation", "Théorème", "Enquête", "Compendium", "Krewe", "Symposium", "Index", "Paradigme", "Construct", "Codex", "Hypothèse", "Appareil"],
};
const GUILD_OF_FR = ["de la Brume", "de Tyrie", "d'Ascalon", "du Dragon", "du Pacte", "d'Orr", "de l'Alchimie Éternelle", "des Six", "des Étendues Sauvages", "de l'Aube", "des Profondeurs", "du Trône", "de la Krytie", "du Givre", "des Braises", "des Oubliés", "de la Vigile", "du Lancesoleil", "de l'Arbre Pâle", "du Crépuscule", "des Lignes de Faille", "du Wyrm", "du Cœur de Pierre", "des Marche-Brume"];
const GUILD_SINGLE_FR = ["Égide", "Némésis", "Apogée", "Vortex", "Requiem", "Solstice", "Équinoxe", "Parangon", "Vêpres", "Oubli", "Souverain", "Chute-du-Wyrm", "Couronne-Tempête", "Cœur-de-Fer", "Prophète-du-Malheur", "Appel-du-Vide", "Faucheur-de-Soleil", "Deuil-de-Givre", "Lune-de-Sang", "Chute-de-Braise", "Belladone", "Bois-Funeste", "Voile-d'Épines", "Garde-Sombre", "Chute-de-Cendres", "Chute-d'Étoiles", "Né-du-Crépuscule", "Porte-Spectrale", "Faucheur-d'Os", "Voile-de-Tempête"];

/* Genre des noms FR (m/f) + formes accordées des adjectifs (mapping index EN). */
const GUILD_NOUN_GENDER_FR = {
  Martial: ["f", "f", "f", "f", "f", "m", "m", "m", "f", "m", "m", "f", "m", "m", "m", "f", "f", "m", "f", "f", "m"],
  Mystique: ["f", "m", "m", "m", "m", "m", "f", "f", "m", "m", "f", "m", "m", "f", "f", "f", "f", "f", "m", "f"],
  Noble: ["m", "f", "f", "f", "f", "m", "f", "f", "f", "m", "f", "m", "m", "m", "f", "m", "f", "f"],
  Sombre: ["m", "f", "m", "m", "m", "f", "f", "m", "f", "m", "f", "m", "f", "m", "f", "m", "m", "f", "f"],
  Nature: ["m", "f", "f", "f", "m", "f", "f", "f", "m", "f", "m", "f", "f", "f", "f", "m", "f", "f"],
  Érudit: ["m", "f", "f", "f", "m", "f", "m", "m", "m", "m", "m", "m", "m", "f", "m"],
};
const GUILD_ADJ_FF_FR = {
  Martial: [{m:"de Fer",f:"de Fer"}, {m:"d'Acier",f:"d'Acier"}, {m:"Cramoisi",f:"Cramoisie"}, {m:"Ardent",f:"Ardente"}, {m:"Brisé",f:"Brisée"}, {m:"Lié par le Sang",f:"Liée par le Sang"}, {m:"Vengeur",f:"Vengeresse"}, {m:"Inébranlable",f:"Inébranlable"}, {m:"Implacable",f:"Implacable"}, {m:"Sauvage",f:"Sauvage"}, {m:"Effronté",f:"Effrontée"}, {m:"Courroucé",f:"Courroucée"}, {m:"Endurci",f:"Endurcie"}, {m:"Né de la Guerre",f:"Née de la Guerre"}, {m:"Forgé en Guerre",f:"Forgée en Guerre"}, {m:"Bardé de Fer",f:"Bardée de Fer"}, {m:"Impitoyable",f:"Impitoyable"}, {m:"Intrépide",f:"Intrépide"}, {m:"Inflexible",f:"Inflexible"}, {m:"Sans Peur",f:"Sans Peure"}, {m:"Vaillant",f:"Vaillante"}, {m:"Sombre",f:"Sombre"}, {m:"Juré du Sang",f:"Jurée du Sang"}, {m:"Tenace",f:"Tenace"}, {m:"Indomptable",f:"Indomptable"}, {m:"d'Avant-garde",f:"d'Avant-garde"}, {m:"Forgé par la Tempête",f:"Forgée par la Tempête"}, {m:"de Bronze",f:"de Bronze"}, {m:"Balafré",f:"Balafrée"}],
  Mystique: [{m:"Arcanique",f:"Arcanique"}, {m:"Astral",f:"Astrale"}, {m:"Éthéré",f:"Éthérée"}, {m:"Voilé",f:"Voilée"}, {m:"Murmurant",f:"Murmurante"}, {m:"Enténébré",f:"Enténébrée"}, {m:"Mystique",f:"Mystique"}, {m:"Fantôme",f:"Fantôme"}, {m:"Spectral",f:"Spectrale"}, {m:"Sinistre",f:"Sinistre"}, {m:"Crépusculaire",f:"Crépusculaire"}, {m:"Lunaire",f:"Lunaire"}, {m:"Lié aux Étoiles",f:"Lié aux Étoilese"}, {m:"Songeur",f:"Songeure"}, {m:"Enchanté",f:"Enchantée"}, {m:"Invisible",f:"Invisible"}, {m:"Marqué par le Destin",f:"Marquée par le Destin"}, {m:"Runique",f:"Runique"}, {m:"Céleste",f:"Céleste"}, {m:"Touché par le Vide",f:"Touchée par le Vide"}, {m:"Scintillant",f:"Scintillante"}, {m:"Sacré",f:"Sacrée"}, {m:"Lié aux Spectres",f:"Liée aux Spectres"}, {m:"Englouti",f:"Engloutie"}, {m:"en Écho",f:"en Écho"}],
  Noble: [{m:"Radieux",f:"Radieuse"}, {m:"Doré",f:"Dorée"}, {m:"Exalté",f:"Exaltée"}, {m:"Souverain",f:"Souveraine"}, {m:"Impérial",f:"Impériale"}, {m:"Éternel",f:"Éternelle"}, {m:"Resplendissant",f:"Resplendissante"}, {m:"Doré à l'Or Fin",f:"Dorée à l'Or Fin"}, {m:"Ascendant",f:"Ascendante"}, {m:"Valeureux",f:"Valeureuse"}, {m:"Honoré",f:"Honorée"}, {m:"Majestueux",f:"Majestueuse"}, {m:"Royal",f:"Royale"}, {m:"Glorieux",f:"Glorieuse"}, {m:"Lumineux",f:"Lumineuse"}, {m:"Couronné",f:"Couronnée"}, {m:"Illustre",f:"Illustre"}, {m:"Vénérable",f:"Vénérable"}, {m:"Immaculé",f:"Immaculée"}, {m:"de Haute Naissance",f:"de Haute Naissance"}],
  Sombre: [{m:"Noir",f:"Noire"}, {m:"Cendré",f:"Cendrée"}, {m:"Maudit",f:"Maudite"}, {m:"Abandonné",f:"Abandonnée"}, {m:"Déchu",f:"Déchue"}, {m:"Flétri",f:"Flétrie"}, {m:"Creux",f:"Creuse"}, {m:"Morne",f:"Morne"}, {m:"d'Effroi",f:"d'Effroi"}, {m:"Sinistre",f:"Sinistre"}, {m:"d'Obsidienne",f:"d'Obsidienne"}, {m:"du Crépuscule",f:"du Crépuscule"}, {m:"Rouge Sang",f:"Rouge Sange"}, {m:"Condamné",f:"Condamnée"}, {m:"Putréfié",f:"Putréfiée"}, {m:"Pestiféré",f:"Pestiférée"}, {m:"Funèbre",f:"Funèbre"}, {m:"Vil",f:"Vile"}, {m:"Corrompu",f:"Corrompue"}, {m:"Vorace",f:"Vorace"}, {m:"de l'Ombre",f:"de l'Ombre"}, {m:"Funéraire",f:"Funéraire"}],
  Nature: [{m:"Verdoyant",f:"Verdoyante"}, {m:"Cerné d'Épines",f:"Cernée d'Épines"}, {m:"Sauvageon",f:"Sauvageonne"}, {m:"de Floraison",f:"de Floraison"}, {m:"Émeraude",f:"Émeraude"}, {m:"Ancien",f:"Ancienne"}, {m:"Moussu",f:"Moussue"}, {m:"Sylvestre",f:"Sylvestre"}, {m:"Enraciné",f:"Enracinée"}, {m:"des Marées",f:"des Marées"}, {m:"Appelé par la Tempête",f:"Appelé par la Tempête"}, {m:"Mordu par le Givre",f:"Mordue par le Givre"}, {m:"Ensoleillé",f:"Ensoleillée"}, {m:"de Terre",f:"de Terre"}, {m:"de Ronciers",f:"de Ronciers"}, {m:"Gardien du Bosquet",f:"Gardien du Bosquete"}, {m:"Balayé par le Vent",f:"Balayée par le Vent"}, {m:"Né de la Rivière",f:"Née de la Rivière"}, {m:"Sang-de-Loup",f:"Sang-de-Loupe"}, {m:"Peau-d'Ours",f:"Peau-d'Ourse"}],
  Érudit: [{m:"Éclairé",f:"Éclairée"}, {m:"Curieux",f:"Curieuse"}, {m:"Empirique",f:"Empirique"}, {m:"Théorique",f:"Théorique"}, {m:"Sans Limites",f:"Sans Limitese"}, {m:"Lucide",f:"Lucide"}, {m:"Méthodique",f:"Méthodique"}, {m:"Ingénieux",f:"Ingénieuse"}, {m:"Calibré",f:"Calibrée"}, {m:"Récursif",f:"Récursive"}, {m:"Quantique",f:"Quantique"}, {m:"Synthétique",f:"Synthétique"}, {m:"Analytique",f:"Analytique"}, {m:"Astucieux",f:"Astucieuse"}, {m:"Perpétuel",f:"Perpétuelle"}, {m:"Infini",f:"Infinie"}, {m:"Précis",f:"Précise"}, {m:"Distillé",f:"Distillée"}],
};



/** Critères : { theme, structure, tagLen, initial, lang: "fr"|"en" } */
export function generateGuild(o = {}) {
  const lang = o.lang === "fr" ? "fr" : "en";
  const theme = o.theme && o.theme !== "Aléatoire" ? o.theme : rand(GUILD_THEMES);
  let structure = o.structure || "any";
  if (structure === "any") structure = rand(["two", "two", "of", "single"]); // pondère "two"

  // Sélection des banques selon la langue
  const ADJ = lang === "fr" ? GUILD_ADJ_FR : GUILD_ADJ;
  const NOUN = lang === "fr" ? GUILD_NOUN_FR : GUILD_NOUN;
  const OF = lang === "fr" ? GUILD_OF_FR : GUILD_OF;
  const SINGLE = lang === "fr" ? GUILD_SINGLE_FR : GUILD_SINGLE;
  const ofProb = lang === "fr" ? 0.6 : 0.6;

  let name;
  if (structure === "single") {
    name = rand(SINGLE);
    if (Math.random() > ofProb) name += " " + rand(OF);
  } else {
    const ni = Math.floor(Math.random() * NOUN[theme].length);
    const ai = Math.floor(Math.random() * ADJ[theme].length);
    const noun = NOUN[theme][ni];
    if (lang === "fr") {
      // Adjectif accordé au genre du nom : « Avant-garde de Fer », « Gueule Flétrie ».
      const gender = GUILD_NOUN_GENDER_FR[theme][ni] || "m";
      const adjForm = GUILD_ADJ_FF_FR[theme][ai];
      const adj = gender === "f" ? adjForm.f : adjForm.m;
      name = `${noun} ${adj}`;
    } else {
      name = `${ADJ[theme][ai]} ${noun}`;
    }
    if (structure === "of") name += " " + rand(OF);
  }

  // Tag : initiales des mots significatifs (on ignore les particules).
  const stop = lang === "fr"
    ? /\b(de|du|des|de la|de l'|d'|le|la|les|aux?)\b/gi
    : /\b(of|the)\b/gi;
  const words = name.replace(stop, " ").replace(/['-]/g, " ").split(/\s+/).filter(Boolean);
  const letters = name.replace(/[^a-zA-ZÀ-ÿ]/g, "");
  const tagLen = o.tagLen && o.tagLen > 0 ? o.tagLen : 2 + Math.floor(Math.random() * 3);
  let tag;
  if (words.length >= tagLen) tag = words.slice(0, tagLen).map((w) => w[0]).join("").toUpperCase();
  else tag = letters.slice(0, tagLen).toUpperCase();
  tag = (tag || "GW").padEnd(2, (letters[1] || "X").toUpperCase()).slice(0, tagLen);
  // Retire les diacritiques du tag (tags GW2 en ASCII)
  tag = tag.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return { id: Math.random().toString(36).slice(2), name, tag: `[${tag}]`, theme, structure };
}

export function generateGuilds(count, o = {}) {
  const out = []; const seen = new Set();
  for (let i = 0; i < count * 30 && out.length < count; i++) {
    const g = generateGuild(o);
    if (o.initial && o.initial !== "Toutes" && g.name[0]?.toUpperCase() !== o.initial) continue;
    if (seen.has(g.name)) continue;
    seen.add(g.name); out.push(g);
  }
  return out;
}
