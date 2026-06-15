/* Dictionnaire central des chaînes d'interface, FR + EN.
   Chaque clé : { fr, en }. Le contexte de langue lit via t("clé"). */
export const STRINGS = {
  // Navigation
  "nav.forge": { fr: "Forge", en: "Forge" },
  "nav.peoples": { fr: "Les Peuples", en: "The Peoples" },
  "nav.coffre": { fr: "Coffre", en: "Vault" },
  "nav.invoke": { fr: "Invoquer", en: "Summon" },
  "nav.nameGen": { fr: "Générateur de noms", en: "Name generator" },
  "nav.warbandsCharr": { fr: "Warbands charr", en: "Charr warbands" },
  "nav.guildNames": { fr: "Noms de guilde", en: "Guild names" },
  "nav.overview": { fr: "Vue d'ensemble", en: "Overview" },
  "nav.professions": { fr: "Les professions", en: "Professions" },
  "nav.glossary": { fr: "Glossaire de Tyrie", en: "Glossary of Tyria" },
  "nav.home": { fr: "Accueil", en: "Home" },

  // Header / réglages
  "set.sound.on": { fr: "Couper les sons", en: "Mute sounds" },
  "set.sound.off": { fr: "Activer les sons", en: "Enable sounds" },
  "set.theme.toLight": { fr: "Mode clair", en: "Light mode" },
  "set.theme.toDark": { fr: "Mode sombre", en: "Dark mode" },
  "set.lang": { fr: "Langue", en: "Language" },

  // Hero
  "hero.kicker": { fr: "Les Royaumes de Tyrie", en: "The Realms of Tyria" },
  "hero.title": { fr: "Le Monde\nEst à Toi", en: "The World\nIs Yours" },
  "hero.lead": {
    fr: "Forge le nom de ton héros selon les vraies traditions des cinq peuples de Guild Wars — humains, charrs, norns, asuras et sylvaris.",
    en: "Forge your hero's name after the true traditions of Guild Wars' five peoples — humans, charr, norn, asura and sylvari.",
  },
  "hero.start": { fr: "Commencer à forger", en: "Start forging" },
  "hero.discover": { fr: "Découvrir les peuples", en: "Discover the peoples" },
  "hero.bg.scenery": { fr: "Fond : paysages", en: "Background: scenery" },
  "hero.bg.gradient": { fr: "Fond : dégradé", en: "Background: gradient" },
  "hero.bg.change": { fr: "changer", en: "change" },

  // Tableau de bord
  "dash.title": { fr: "Que veux-tu forger aujourd'hui ?", en: "What will you forge today?" },
  "dash.forge.desc": { fr: "5 races, ~200 prénoms chacune, filtres avancés.", en: "5 races, ~200 first names each, advanced filters." },
  "dash.warbands.desc": { fr: "Une unité complète, thématisée par légion.", en: "A full unit, themed by legion." },
  "dash.guildes.desc": { fr: "Noms épiques + tag, 6 thèmes, 65 000 possibilités.", en: "Epic names + tag, 6 themes, 65,000 possibilities." },
  "dash.peuples.desc": { fr: "L'encyclopédie des cinq races de Tyrie.", en: "The encyclopedia of Tyria's five races." },

  // Bandes
  "band.peoples.kicker": { fr: "Cinq peuples, cinq traditions", en: "Five peoples, five traditions" },
  "band.peoples.title": { fr: "Des noms fidèles au lore", en: "Names true to the lore" },
  "band.peoples.text": {
    fr: "Chaque race suit sa vraie convention de nommage : warbands charr, patronymes norns, double consonne asura, cycles sylvaris, ethnies humaines. Plus de 860 000 noms possibles.",
    en: "Each race follows its true naming convention: charr warbands, norn patronymics, asura double consonants, sylvari cycles, human ethnicities. Over 860,000 possible names.",
  },
  "band.peoples.cta": { fr: "Explorer les peuples", en: "Explore the peoples" },
  "band.warbands.kicker": { fr: "Pour les charrs", en: "For the charr" },
  "band.warbands.title": { fr: "Forge une warband entière", en: "Forge a whole warband" },
  "band.warbands.text": {
    fr: "Génère une unité de combat complète : prénoms romains, nom de warband partagé, rôles distincts thématisés et hiérarchie, du tribun aux soldats.",
    en: "Generate a full combat unit: Roman first names, a shared warband name, distinct themed roles and ranks, from tribune to soldiers.",
  },
  "band.warbands.cta": { fr: "Former une warband", en: "Form a warband" },
  "band.guildes.kicker": { fr: "Compagnies & ordres", en: "Companies & orders" },
  "band.guildes.title": { fr: "Nomme ta guilde", en: "Name your guild" },
  "band.guildes.text": {
    fr: "Un nom de guilde épique et son tag court, dans l'esprit des grands ordres de Tyrie. Six thèmes au choix.",
    en: "An epic guild name and its short tag, in the spirit of Tyria's great orders. Six themes to choose from.",
  },
  "band.guildes.cta": { fr: "Fonder une guilde", en: "Found a guild" },

  // Champs communs
  "field.race": { fr: "Race", en: "Race" },
  "field.sex": { fr: "Sexe", en: "Sex" },
  "field.format": { fr: "Format", en: "Format" },
  "field.sound": { fr: "Sonorité", en: "Sound" },
  "field.legion": { fr: "Légion charr", en: "Charr legion" },
  "field.legionShort": { fr: "Légion", en: "Legion" },
  "field.ethnie": { fr: "Ethnie humaine", en: "Human ethnicity" },
  "field.theme": { fr: "Thème", en: "Theme" },
  "field.structure": { fr: "Structure", en: "Structure" },
  "field.tag": { fr: "Tag", en: "Tag" },
  "field.initial": { fr: "Initiale", en: "Initial" },
  "field.maxLen": { fr: "Longueur max", en: "Max length" },
  "field.sort": { fr: "Tri", en: "Sort" },
  "field.count": { fr: "Effectif", en: "Size" },
  "field.number": { fr: "Nombre", en: "Number" },
  "opt.random": { fr: "Aléatoire", en: "Random" },
  "opt.male": { fr: "Masculin", en: "Male" },
  "opt.female": { fr: "Féminin", en: "Female" },
  "opt.all": { fr: "Toutes", en: "All" },
  "opt.soft": { fr: "Douce", en: "Soft" },
  "opt.hard": { fr: "Dure", en: "Hard" },
  "opt.firstLast": { fr: "Prénom + Nom", en: "First + Last" },
  "opt.firstOnly": { fr: "Prénom seul", en: "First name only" },
  "opt.lastOnly": { fr: "Nom seul", en: "Last name only" },
  "opt.noLimit": { fr: "Sans limite", en: "No limit" },
  "opt.sort.none": { fr: "Ordre de génération", en: "Generation order" },
  "opt.sort.race": { fr: "Par race", en: "By race" },
  "opt.sort.length": { fr: "Par longueur", en: "By length" },
  "opt.sort.alpha": { fr: "Alphabétique", en: "Alphabetical" },

  // Forge
  "forge.title": { fr: "Forge des noms", en: "Name forge" },
  "forge.sub": { fr: "Choisis une race (ou laisse le hasard), affine avec les filtres, puis invoque tes héros.", en: "Pick a race (or leave it to chance), refine with filters, then summon your heroes." },
  "forge.advanced": { fr: "Filtres avancés", en: "Advanced filters" },
  "forge.noRepeat": { fr: "Éviter les répétitions", en: "Avoid repeats" },
  "forge.resetHistory": { fr: "Réinitialiser l'historique", en: "Reset history" },
  "forge.tradition": { fr: "Tradition de nommage", en: "Naming tradition" },
  "forge.list": { fr: "Liste", en: "List" },
  "forge.grid": { fr: "Grille", en: "Grid" },
  "forge.invoke": { fr: "Invoquer", en: "Summon" },
  "forge.forging": { fr: "Invocation…", en: "Summoning…" },
  "forge.hintSpace": { fr: "relance", en: "regenerate" },
  "forge.hintG": { fr: "change l'affichage", en: "toggle view" },
  "forge.history.show": { fr: "voir l'historique", en: "show history" },
  "forge.history.hide": { fr: "masquer l'historique", en: "hide history" },
  "forge.empty": { fr: "Choisis tes paramètres, puis invoque tes héros. Garde tes trouvailles dans le coffre, compare-les, ou reforge un nom isolé.", en: "Choose your settings, then summon your heroes. Keep your finds in the vault, compare them, or reforge a single name." },
  "forge.compare": { fr: "Comparateur", en: "Comparator" },
  "forge.empty.field": { fr: "Vider", en: "Clear" },
  "forge.history.title": { fr: "Historique de session", en: "Session history" },
  "forge.history.clear": { fr: "Effacer", en: "Clear" },
  "forge.remove": { fr: "retirer", en: "remove" },

  // Actions cartes
  "card.copyName": { fr: "Copier le nom", en: "Copy name" },
  "card.copyLore": { fr: "Copier nom + lore", en: "Copy name + lore" },
  "card.pronounce": { fr: "Prononciation", en: "Pronunciation" },
  "card.reforge": { fr: "Reforger ce nom", en: "Reforge this name" },
  "card.compare": { fr: "Comparer", en: "Compare" },
  "card.save": { fr: "Garder dans le coffre", en: "Keep in the vault" },
  "card.unsave": { fr: "Retirer du coffre", en: "Remove from the vault" },

  // Warbands
  "wb.title": { fr: "Générateur de warband", en: "Warband generator" },
  "wb.sub": { fr: "Une warband charr complète. Le thème oriente les rôles — une warband des Flammes brûle, une warband de Sang déchire.", en: "A full charr warband. The theme drives the roles — a Flame warband burns, a Blood warband tears." },
  "wb.hint": { fr: "Astuce : choisir une légion de Fer / Sang / Cendres / Flammes verrouille son thème de rôles.", en: "Tip: choosing an Iron / Blood / Ash / Flame legion locks its role theme." },
  "wb.form": { fr: "Former la warband", en: "Form the warband" },
  "wb.copy": { fr: "Copier la liste", en: "Copy the list" },
  "wb.copied": { fr: "Copié", en: "Copied" },
  "wb.empty": { fr: "Choisis un thème, une légion et un effectif, puis forme ta warband.", en: "Choose a theme, a legion and a size, then form your warband." },
  "wb.independent": { fr: "Warband indépendante", en: "Independent warband" },
  "wb.members": { fr: "membres", en: "members" },

  // Guildes
  "guild.title": { fr: "Générateur de guilde", en: "Guild generator" },
  "guild.sub": { fr: "Un nom de guilde épique et son tag, dans l'esprit des ordres de Tyrie. Plus de 65 000 noms possibles, répartis en six thèmes.", en: "An epic guild name and its tag, in the spirit of Tyria's orders. Over 65,000 possible names across six themes." },
  "guild.found": { fr: "Fonder", en: "Found" },
  "guild.empty": { fr: "Choisis un thème (ou laisse au hasard) et forge le nom de ta prochaine compagnie.", en: "Choose a theme (or leave it random) and forge the name of your next company." },
  "guild.struct.two": { fr: "Deux mots", en: "Two words" },
  "guild.struct.of": { fr: "Avec « de… »", en: "With \u201cof\u2026\u201d" },
  "guild.struct.single": { fr: "Un mot épique", en: "One epic word" },
  "guild.tag.random": { fr: "Aléatoire (2-4)", en: "Random (2-4)" },
  "guild.tag.n": { fr: "lettres", en: "letters" },
  "guild.langNote.fr": { fr: "Noms générés en français.", en: "Names generated in French." },
  "guild.langNote.en": { fr: "Noms générés en anglais.", en: "Names generated in English." },

  // Peuples
  "peoples.title": { fr: "Les peuples de Tyrie", en: "The peoples of Tyria" },
  "peoples.sub": { fr: "Cinq races jouables, cinq traditions de nommage. Choisis un peuple pour découvrir son histoire, sa convention et des exemples canon.", en: "Five playable races, five naming traditions. Pick a people to discover its history, convention and canon examples." },
  "peoples.convention": { fr: "Convention de nommage", en: "Naming convention" },
  "peoples.examples": { fr: "Exemples canon", en: "Canon examples" },

  // Professions
  "prof.title": { fr: "Les professions", en: "Professions" },
  "prof.sub": { fr: "Les neuf professions de Guild Wars 2. Toutes accessibles à chaque race, elles définissent le style de jeu plus que l'identité du personnage.", en: "The nine professions of Guild Wars 2. Available to every race, they define playstyle more than character identity." },
  "prof.note": { fr: "Note : la profession n'influence pas le nom du personnage (sauf indirectement chez les charrs). C'est pourquoi la Forge ne lie pas nom et profession.", en: "Note: profession does not influence a character's name (except indirectly for the charr). That's why the Forge does not tie name to profession." },

  // Glossaire
  "gloss.title": { fr: "Glossaire de Tyrie", en: "Glossary of Tyria" },
  "gloss.sub": { fr: "Les termes du lore qui reviennent dans les conventions de nommage et l'univers.", en: "The lore terms that recur across naming conventions and the setting." },

  // Coffre
  "coffre.title": { fr: "Le coffre", en: "The vault" },
  "coffre.sub": { fr: "Tes noms gardés, conservés d'une visite à l'autre. Copie-les ou exporte-les dans un fichier texte.", en: "Your kept names, saved between visits. Copy them or export them to a text file." },
  "coffre.empty": { fr: "Ton coffre est vide. Marque des noms de l'étoile depuis n'importe quelle page pour les ranger ici.", en: "Your vault is empty. Star names from any page to store them here." },
  "coffre.count1": { fr: "nom", en: "name" },
  "coffre.countN": { fr: "noms", en: "names" },
  "coffre.copyAll": { fr: "Tout copier", en: "Copy all" },
  "coffre.copied": { fr: "Copié", en: "Copied" },
  "coffre.export": { fr: "Exporter .txt", en: "Export .txt" },
  "coffre.clear": { fr: "Vider", en: "Clear" },
  "coffre.confirmTitle": { fr: "Vider le coffre ?", en: "Empty the vault?" },
  "coffre.confirmBody": { fr: "Tous les noms gardés seront définitivement retirés du coffre. Cette action est irréversible.", en: "All kept names will be permanently removed from the vault. This action cannot be undone." },
  "coffre.confirmYes": { fr: "Oui, tout vider", en: "Yes, clear all" },
  "coffre.cancel": { fr: "Annuler", en: "Cancel" },

  // Footer
  "footer.tagline": { fr: "Un générateur de noms fidèle au lore de Guild Wars 2.", en: "A name generator faithful to the lore of Guild Wars 2." },
  "footer.follow": { fr: "Suivez le lore", en: "Follow the lore" },
  "footer.col.forge": { fr: "Forge", en: "Forge" },
  "footer.col.universe": { fr: "Univers", en: "Universe" },
  "footer.col.data": { fr: "Mes données", en: "My data" },
  "footer.conventions": { fr: "Conventions de nommage", en: "Naming conventions" },
  "footer.legal": { fr: "Conventions d'après wiki.guildwars2.com · Noms générés fictifs. Projet de fan non affilié à ArenaNet / NCSOFT. Logo et visuels recréés, sans asset propriétaire.", en: "Conventions based on wiki.guildwars2.com · Generated names are fictional. Fan project not affiliated with ArenaNet / NCSOFT. Logo and visuals recreated, no proprietary assets." },

  // Breadcrumb labels
  "bc.forge": { fr: "Forge des noms", en: "Name forge" },
  "bc.warbands": { fr: "Warbands", en: "Warbands" },
  "bc.guildes": { fr: "Guildes", en: "Guilds" },
  "bc.peuples": { fr: "Les Peuples", en: "The Peoples" },
  "bc.professions": { fr: "Professions", en: "Professions" },
  "bc.glossaire": { fr: "Glossaire", en: "Glossary" },
  "bc.coffre": { fr: "Coffre", en: "Vault" },

  // Divers
  "common.backTop": { fr: "Retour en haut", en: "Back to top" },
  "common.otherFact": { fr: "Autre anecdote", en: "Another fact" },

  // Nav additions
  "nav.tools": { fr: "Outils", en: "Tools" },
  "nav.quiz": { fr: "Quel peuple es-tu ?", en: "Which people are you?" },
  "nav.compare": { fr: "Comparateur de races", en: "Race comparator" },
  "nav.roster": { fr: "Mes personnages", en: "My characters" },
  "nav.timeline": { fr: "Chronologie de Tyrie", en: "Timeline of Tyria" },

  // Quiz
  "quiz.title": { fr: "Quel peuple de Tyrie es-tu ?", en: "Which people of Tyria are you?" },
  "quiz.sub": { fr: "Cinq questions, et le lore décide. Pour le plaisir.", en: "Five questions, and the lore decides. Just for fun." },
  "quiz.resultTitle": { fr: "Ton verdict", en: "Your verdict" },
  "quiz.youAre": { fr: "Tu es", en: "You are" },
  "quiz.retry": { fr: "Recommencer", en: "Try again" },

  // Comparateur
  "compare.title": { fr: "Comparateur de races", en: "Race comparator" },
  "compare.sub": { fr: "Foyer, tempérament et identité des cinq peuples, côte à côte.", en: "Home, temperament and identity of the five peoples, side by side." },
  "compare.home": { fr: "Foyer", en: "Home" },
  "compare.trait": { fr: "Tempérament", en: "Temperament" },

  // Roster
  "roster.title": { fr: "Mes personnages", en: "My characters" },
  "roster.sub": { fr: "Garde la trace de tes héros. Stocké sur ton navigateur, rien n'est envoyé en ligne.", en: "Keep track of your heroes. Stored in your browser, nothing is sent online." },
  "roster.name": { fr: "Nom", en: "Name" },
  "roster.namePh": { fr: "Nom du personnage", en: "Character name" },
  "roster.prof": { fr: "Profession", en: "Profession" },
  "roster.note": { fr: "Note", en: "Note" },
  "roster.notePh": { fr: "Optionnel (serveur, build…)", en: "Optional (server, build…)" },
  "roster.add": { fr: "Ajouter", en: "Add" },
  "roster.remove": { fr: "Retirer", en: "Remove" },
  "roster.empty": { fr: "Aucun personnage pour l'instant. Ajoute ton premier héros ci-dessus.", en: "No characters yet. Add your first hero above." },

  // Timeline
  "timeline.title": { fr: "Chronologie de Tyrie", en: "Timeline of Tyria" },
  "timeline.sub": { fr: "Les grands jalons de l'histoire du monde, des dragons anciens à l'ère des héros.", en: "The great milestones of the world's history, from the Elder Dragons to the age of heroes." },
  "timeline.note": { fr: "Repères de lore simplifiés et paraphrasés d'après le wiki de Guild Wars 2. AE = année de la marque exilique.", en: "Lore milestones simplified and paraphrased from the Guild Wars 2 wiki. AE = After the Exodus." },

  // Breadcrumb additions
  "bc.quiz": { fr: "Quiz", en: "Quiz" },
  "bc.comparateur": { fr: "Comparateur", en: "Comparator" },
  "bc.roster": { fr: "Mes personnages", en: "My characters" },
  "bc.timeline": { fr: "Chronologie", en: "Timeline" },

  // Nav additions (codex)
  "nav.regions": { fr: "Régions & villes", en: "Regions & cities" },
  "nav.dragons": { fr: "Dragons anciens", en: "Elder Dragons" },
  "nav.pantheon": { fr: "Esprits & Dieux", en: "Spirits & Gods" },

  // Régions
  "regions.title": { fr: "Régions & villes de Tyrie", en: "Regions & cities of Tyria" },
  "regions.sub": { fr: "Les grandes contrées du monde et leurs capitales, foyer de chaque peuple.", en: "The world's great lands and their capitals, home to each people." },
  "regions.capital": { fr: "Capitale", en: "Capital" },

  // Dragons
  "dragons.title": { fr: "Les Dragons anciens", en: "The Elder Dragons" },
  "dragons.sub": { fr: "Les forces primordiales qui régulent la magie de Tyrie — et la menacent en s'éveillant.", en: "The primordial forces that regulate Tyria's magic — and threaten it when they wake." },
  "dragons.note": { fr: "Bestiaire paraphrasé d'après le wiki de Guild Wars 2. Les dragons et événements peuvent varier selon l'avancée du jeu.", en: "Bestiary paraphrased from the Guild Wars 2 wiki. Dragons and events may vary with game progression." },

  // Panthéon
  "pantheon.title": { fr: "Esprits & Dieux", en: "Spirits & Gods" },
  "pantheon.sub": { fr: "Les Esprits de la Nature vénérés par les norns, et les Six Dieux humains.", en: "The Spirits of the Wild revered by the norn, and the human Six Gods." },
  "pantheon.spirits": { fr: "Esprits de la Nature (Norns)", en: "Spirits of the Wild (Norn)" },
  "pantheon.gods": { fr: "Les Six Dieux (Humains)", en: "The Six Gods (Humans)" },

  // Breadcrumb codex
  "bc.regions": { fr: "Régions", en: "Regions" },
  "bc.dragons": { fr: "Dragons anciens", en: "Elder Dragons" },
  "bc.pantheon": { fr: "Esprits & Dieux", en: "Spirits & Gods" },
};
