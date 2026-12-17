# Notes de sélection

Pourquoi la liste fait 16 entrées et pas 20, et ce qu'on a retiré de la liste source (le tweet de tivollem et la vidéo de référence).

## Retiré — mort ou inactif

- **Shap-E** (openai/shap-e) — génération 3D depuis texte/image. Dernier commit en juin 2024, plus maintenu. Hors de la sélection.
- **Theatre.js** (theatre-js/theatre) — éditeur de motion design pour le web. Dernier commit en août 2024, projet arrêté. Retiré.

## Retiré — pas un dépôt

- **Codex plugins** — ce n'est pas un dépôt, c'est un mécanisme d'installation. Couvert dans ce README par les entrées qui fournissent un plugin Codex (HyperFrames, Cinetic) et par la colonne « Comment s'en servir ».
- **Imagegen** — la génération d'images n'est pas un outil de motion design pilotable en code ; c'est une famille de modèles, souvent payants. Hors périmètre (le banc d'essai note d'ailleurs le coût de la génération payante en contrepoint des rendus locaux gratuits).
- **Figma motion** — « Figma Motion » désigne une fonctionnalité native de Figma, pas un dépôt open source installable. La recherche GitHub ne remonte que des dépôts à 0 étoile, non maintenus. Retiré.

## Gardé avec un avertissement de licence

- **Remotion** — source disponible, mais licence en deux étages : libre pour les indépendants et les équipes ≤ 3 personnes (usage commercial inclus), **licence société payante au-delà**. À vérifier avant un usage en entreprise.
- **GSAP** — 100 % gratuit depuis 2025 (y compris les plugins, via Webflow), mais sous la licence « standard, no charge » de GreenSock, qui n'est pas une licence OSI. Lu dans le README (« GreenSock's standard "no charge" license »).
- **FFmpeg** — double licence LGPL-2.1+ / GPL-2.0+ selon la configuration de build (l'API GitHub renvoie « NOASSERTION », donc on lit le `COPYING` du dépôt pour trancher au moment de la distribution).

## Gardé mais à surveiller (dernier commit qui vieillit)

- **Revideo** — dernier commit 15/07/2026 (≈ 5 mois au relevé). Encore valide, mais le rythme a ralenti ; gardé car c'est le principal fork Remotion orienté montage.
- **Motion Canvas** — dernier commit 02/07/2026. Gardé (très utilisé pour les explainers vectoriels), mais à surveiller.
- **Lottie-web** — dernier commit 01/09/2025. AirbnB l'a passé en maintenance ; gardé car il reste la référence pour lire du Lottie dans le web.

## Ajouté hors liste source

- **Cinetic** (Leonxlnx/cinetic) — ajouté à la demande de Djihadi : c'est le modèle « films + source » du dépôt, et le skill motion design le plus abouti pour agents en 2026.
- **Brag** — ajouté : la commande « transforme ton projet en vidéo de lancement » est exactement l'usage que ce dépôt vise.
- **Revideo, Motion Canvas, Manim, Lottie-web, Anime.js, Herk Edit Kit** — ajoutés car actifs et complémentaires : un fork Remotion orienté montage (Revideo), des explainers vectoriels (Motion Canvas), l'animation mathématique (Manim), la lecture Lottie dans le web (Lottie-web), un moteur d'animation léger (Anime.js) et un kit de montage de rushs par-dessus HyperFrames (Herk Edit Kit).

## Règle de relevé

Étoiles et date du dernier commit lues via l'API GitHub le 17/12/2026 (compte `gh` de Djihadi, aucune dépense treg). Les licences sont lues dans les fichiers du dépôt (`LICENSE`, `COPYING`, ou la section licence du README), pas devinées depuis la métadonnée GitHub — deux licences « NOASSERTION » l'exigeaient (Remotion, FFmpeg).

## Sur le nom du dépôt

`agent-motion-studio` est provisoire. Alternative plus explicite : `motion-studio-pour-agents` ou `agent-video-kit`. À trancher par chief avec Djihadi avant la création du dépôt distant.
