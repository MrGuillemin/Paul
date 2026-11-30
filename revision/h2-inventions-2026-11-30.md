# H2 · Inventions majeures — livraison du 30 novembre 2026

## Résultat

La partie 4 est rattachée à H2 « Les révolutions du XIXᵉ siècle ». Les parties 1 à 3 et leurs 18 exercices restent accessibles. H2 comprend désormais 27 exercices, dont les neuf nouveaux exercices de la partie 4. L’ancien bilan cumulatif de la partie 3 devient le bilan général des quatre parties, sans ajout d’une leçon indépendante.

Les 11 repères du cahier sont conservés : Pascaline 1642, pile électrique 1799, télégraphe 1832, photographie / premier appareil photo 1839, télégraphe en morse 1840, dynamo 1870, téléphone 1876, phonographe 1877, vaccin contre la rage 1885, cinématographe / cinéma 1895, première télévision 1931. Ils sont présentés comme des repères scolaires. Les dates historiques déjà corrigées des transports sont conservées.

Les banques des neuf exercices contiennent respectivement 11, 11, 11, 30, 22, 30, 11, 9 et 94 entrées. Elles n’inventent aucune date pour atteindre 30. Les séries comportent 10 questions, sauf les cinq associations, les neuf fiches visuelles (un appareil différent par fiche pour éviter une dixième image répétée) et les bilans de 20 questions. La frise possède deux niveaux, des boutons accessibles et le glisser-déposer. Les réponses libres acceptent les variantes déclarées, les majuscules et l’absence d’accents.

Le bilan des inventions tire exactement 4 dates, 4 noms, 4 usages, 3 frises, 3 images et 2 siècles. Quatorze questions sont entièrement à saisir ; les images demandent en plus le nom et la date en saisie libre. Le bilan général réutilise les banques existantes et tire exactement 5 questions de chacune des 4 parties parmi 160 entrées. Les 30 anciens identifiants du bilan sont conservés. Les anciennes questions sur les légendes illisibles sont replacées dans le contexte du document de départ, puisque la nouvelle fiche fournit les correspondances.

Neuf documents historiques sont stockés localement. Leurs auteurs, URL sources, licences et empreintes sont dans `Histoire/Lecon-2/Inventions-majeures/images/sources.json`, avec les crédits visibles sur la page. Les documents illustrent des familles d’appareils : leur date de fabrication ou de publication peut différer du repère scolaire demandé. Les images totalisent moins de 900 Ko. Le moteur partagé, les feuilles de style partagées et les fichiers des autres matières ne sont pas modifiés.

## Vérifications effectuées

- 40 tests automatiques réussis dans les cinq suites `tests/*.test.cjs` : correspondances, variantes, refus des réponses incorrectes, 30 vrai/faux équilibrés, siècles, frises et 100 tirages par banque. Les suites de non-régression couvrent aussi les anciens contenus et la hiérarchie du catalogue.
- Contrôle des 9 fichiers image : présence, taille, licence et empreinte SHA-256.
- Parcours réel dans Chromium : 114 questions corrigées avec succès (94 dans les neuf exercices et 20 dans le bilan général), score et bilan final.
- Vérification des indices au premier échec et de la correction au deuxième, reprise, nouvelle série et saisie avec Entrée.
- Frises avec et sans dates, affichage de la frise corrigée, déplacements par boutons et glisser-déposer.
- Association : cinq inventions et seulement leurs cinq dates mélangées.
- Chargement et décodage des neuf images ; aucune erreur JavaScript ni ressource manquante dans le parcours.
- Affichage sans débordement horizontal en 320, 375, 768 et 1280 pixels ; contexte tactile 375 pixels.
- Chargement des trois parties existantes et de leurs six activités chacune.

Reproduire les tests unitaires : `for f in tests/*.test.cjs; do node "$f" || exit 1; done`.

Reproduire le parcours navigateur (Playwright et Chromium nécessaires) : `node tests/h2-inventions.browser.cjs`.

## Fichiers modifiés

- `Histoire/Lecon-2/index.html`
- `Histoire/Lecon-2/Machine-a-vapeur/index.html`
- `Histoire/Lecon-2/Revolution-des-transports/index.html`
- `Histoire/Lecon-2/Revolution-industrie/index.html`
- `Histoire/Lecon-2/Revolution-industrie/questions.json`
- `histoire-geo/index.html`
- `revision/catalogue.json`
- `tests/ajouts-2026-11-20.test.cjs`

## Fichiers créés

- `Histoire/Lecon-2/Inventions-majeures/SOURCES.md`
- `Histoire/Lecon-2/Inventions-majeures/images/cinema.png`
- `Histoire/Lecon-2/Inventions-majeures/images/dynamo.png`
- `Histoire/Lecon-2/Inventions-majeures/images/pascaline.png`
- `Histoire/Lecon-2/Inventions-majeures/images/phonographe.jpg`
- `Histoire/Lecon-2/Inventions-majeures/images/photo.jpg`
- `Histoire/Lecon-2/Inventions-majeures/images/pile.png`
- `Histoire/Lecon-2/Inventions-majeures/images/sources.json`
- `Histoire/Lecon-2/Inventions-majeures/images/telegraphe.jpg`
- `Histoire/Lecon-2/Inventions-majeures/images/telephone.jpg`
- `Histoire/Lecon-2/Inventions-majeures/images/television.jpg`
- `Histoire/Lecon-2/Inventions-majeures/index.html`
- `Histoire/Lecon-2/Inventions-majeures/inventions.css`
- `Histoire/Lecon-2/Inventions-majeures/inventions.js`
- `Histoire/Lecon-2/Inventions-majeures/inventions.json`
- `Histoire/Lecon-2/Inventions-majeures/questions.json`
- `Histoire/Lecon-2/Revolution-industrie/bilan.js`
- `tests/h2-inventions.browser.cjs`
- `tests/h2-inventions.test.cjs`
- `revision/h2-inventions-2026-11-30.md` (ce rapport).
