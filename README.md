# Forge des Noms · Tyrie — bilingue FR/EN

Générateur de noms multi-pages fidèle au lore de **Guild Wars 2**, habillé dans la
direction artistique du site officiel, **entièrement bilingue français / anglais**.

## Lancer
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Bilingue (FR/EN)
Sélecteur **FR/EN** dans l'en-tête (mémorisé, détecte la langue du navigateur au
premier lancement). Tout le site bascule : navigation, boutons, titres, lore,
glossaire, professions, conventions, et **les noms de guilde eux-mêmes**
(« Avant-garde de Fer » en FR, « Iron Vanguard » en EN), avec accord en genre
correct côté français.

## Pages
Accueil (hero + tableau de bord), Forge (noms), Warbands, Guildes, Peuples,
Professions, Glossaire, Coffre. Navigation par hash (URLs partageables), fil
d'Ariane, retour-en-haut, animations au scroll.

## Réglages mémorisés
Langue FR/EN · thème clair/sombre · fond paysages/dégradé · sons d'interface.

## Architecture i18n
```
src/data/i18n.js          dictionnaire central des chaînes d'interface {fr,en}
src/context/LangContext   fournit lang + t("clé") ; persiste le choix
src/data/lore.js,extra.js  contenus encyclopédiques bilingues
src/lib/generator.js       banques de guilde FR + EN, accord en genre
```
Les composants lisent `t("clé")` (interface) ou `champ[lang]` (contenus/données).

---
Conventions paraphrasées d'après wiki.guildwars2.com. Noms fictifs. Projet de fan
non affilié à ArenaNet / NCSOFT ; logo et visuels recréés, sans asset propriétaire.
