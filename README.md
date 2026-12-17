# Studio motion pour agents IA

Ton agent de code peut devenir un vrai studio de motion design, si tu lui donnes les bons dépôts.

Ce dépôt rassemble **16 outils de motion design pilotables par un agent** (Claude Code, Codex, Hermes, Cursor…), chacun avec sa licence vérifiée, sa commande d'installation exacte et **un prompt à copier-coller** pour démarrer. La liste est en libre accès, sans formulaire, sans e-mail.

En bonus, deux choses qu'une liste recopiée n'a pas :

- un **banc d'essai réel** : les temps de rendu mesurés chez nous, sur un serveur sans GPU, méthode par méthode ;
- [**six films à regarder et à refaire**](films/README.md), avec leurs sources, leurs affiches et leurs musiques originales.

## Pour qui

- Développeurs et DevOps qui veulent générer des teasers, démos et reels **sans ouvrir After Effects**.
- Agents IA (Claude Code, Codex, Hermes, Cursor) : les skills listés ici se posent en une commande et donnent à l'agent le mode d'emploi complet.
- Indépendants qui montent des vidéos de lancement à partir de leur code ou de leur produit.

## Comment s'en servir

Récupère d'abord le dépôt :

```bash
git clone https://github.com/A-Djihadi/agent-motion-studio.git
```

Deux familles d'outils, deux façons de les donner à ton agent :

- **Les skills d'agent** (HyperFrames, Cinetic, motion-design-skill, Brag) s'installent via `npx skills add …` et se pilotent en langage naturel : l'agent lit la doc embarquée et exécute la boucle complète (plan → HTML/scène → rendu → contrôle).
- **Les bibliothèques de code** (Remotion, three.js, GSAP, Motion, Manim, FFmpeg…) s'installent via npm/pip et se pilotent par des prompts qui décrivent l'animation, le format et le rendu.

Pour chaque entrée, le bloc « Prompt à copier » est testé contre la doc du dépôt : colle-le, adapte le sujet, lance.

| Agent | Comment lancer |
| --- | --- |
| **Claude Code** | `npx skills add <dépôt>` puis demande en `/` (ex. `/hyperframes`) |
| **Codex** | `codex plugin add …` ou `npx skills add …` selon l'outil |
| **Hermes / Cursor** | `npx skills add …` (registry skills.sh) ou installation npm/pip directe |

> **Note sur les licences.** Chaque outil garde sa propre licence (indiquée à chaque entrée, lue dans le dépôt au 17/12/2026). Ce dépôt est sous CC-BY-4.0, mais cette licence ne couvre que *mon* texte et mes prompts, pas les outils listés. Deux cas à connaître avant usage commercial : **Remotion** (licence libre pour les indépendants et équipes ≤ 3, licence société au-delà) et **GSAP** (licence « standard, sans frais » de GreenSock, pas une licence OSI).

---

## Les 16 outils

Étoiles et date du dernier commit relevées le **17/12/2026**.

### 1. HyperFrames : HTML vers MP4, par HeyGen

- **Lien** : https://github.com/heygen-com/hyperframes
- **Licence** : Apache-2.0
- **Étoiles / dernier commit** : ≈ 109 200 · 17/12/2026
- **Ce que ça fait** : un éditeur vidéo open source qui transforme du HTML/CSS/JS en MP4 déterministe, piloté par un agent ou en CLI.
- **Quand le choisir** : quand tu veux une vidéo sociale (captions, overlays, musique) éditée au texte, ou un pipeline de rendu HTML→vidéo automatisé. C'est la base la plus complète pour un agent.
- **Installation** :
  ```bash
  npx skills add heygen-com/hyperframes
  # puis, en CLI manuelle :
  npx hyperframes init ma-video && cd ma-video
  npx hyperframes render
  ```
- **Prompt à copier** :
  ```text
  Utilise /hyperframes pour créer une vidéo produit de 10 secondes :
  titre en fondu à l'ouverture, un visuel d'arrière-plan, musique discrète.
  Rends en MP4 1080×1920. Vérifie avec `npx hyperframes lint` avant de rendre.
  ```

### 2. Remotion : vidéo programmée en React

- **Lien** : https://github.com/remotion-dev/remotion
- **Licence** : Remotion License (libre pour les indépendants et équipes ≤ 3 ; licence société au-delà)
- **Étoiles / dernier commit** : ≈ 79 900 · 17/12/2026
- **Ce que ça fait** : crée des vidéos en écrivant du React, rendues image par image avec FFmpeg.
- **Quand le choisir** : quand tu veux une vidéo 100 % code, versionnable et testable, avec des données dynamiques (chiffres, graphes, texte).
- **Installation** :
  ```bash
  npx create-video@latest
  ```
- **Prompt à copier** :
  ```text
  Crée une composition Remotion qui anime [mon sujet] en React :
  30 fps, 1920×1080, durée 15 s. Fais bouger [l'élément clé] avec un spring.
  Rends avec `npx remotion render` et contrôle l'export.
  ```

### 3. Cinetic : films de lancement pilotés par l'agent

- **Lien** : https://github.com/Leonxlnx/cinetic
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 2 510 · 16/12/2026
- **Ce que ça fait** : un skill motion design qui écrit le script, anime les visuels, cale la musique et contrôle l'export. Tu obtiens le film **et le code pour le modifier**.
- **Quand le choisir** : pour un film de lancement, une démo produit ou un explainer « cinématique » avec du rythme et des effets. Le bon choix pour rapprocher la caméra d'une interface.
- **Installation** :
  ```bash
  npx skills add Leonxlnx/cinetic --skill cinetic-studio
  ```
- **Prompt à copier** :
  ```text
  Utilise $cinetic-studio pour faire un film de lancement de 20 secondes
  pour [mon produit]. Montre comment [l'interaction clé] change la donne.
  Livre le film avec musique, effets, crédits et source éditable.
  ```

### 4. Revideo : vidéo avec du code (fork de Remotion)

- **Lien** : https://github.com/redotvideo/revideo (dépôt renommé `midrender/revideo`, l'ancien lien redirige)
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 4 280 · 15/07/2026
- **Ce que ça fait** : un framework TypeScript pour créer des vidéos avec du code, orienté montage et génération programmatique.
- **Quand le choisir** : quand tu veux l'esprit Remotion avec des API de montage plus haut niveau et un support éditeur intégré.
- **Installation** :
  ```bash
  npm init @revideo@latest
  ```
- **Prompt à copier** :
  ```text
  Génère un projet Revideo (npm init @revideo@latest) qui raconte
  [ma fonctionnalité] en 15 secondes, 1080p. Ajoute un titre animé,
  un zoom sur [l'écran] et une fin avec logo.
  ```

### 5. Motion Canvas : animations vectorielles en code

- **Lien** : https://github.com/motion-canvas/motion-canvas
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 21 260 · 02/07/2026
- **Ce que ça fait** : crée des animations vectorielles programmatiques (TypeScript) avec un éditeur visuel en direct.
- **Quand le choisir** : pour des explainers animés, des schémas qui bougent, des animations d'idées, quand le dessin vectoriel prime sur la photo.
- **Installation** :
  ```bash
  npm init @motion-canvas@latest
  ```
- **Prompt à copier** :
  ```text
  Crée une scène Motion Canvas qui anime [mon concept] en formes
  vectorielles, durée 12 s. Utilise des courbes et des fondus entre
  étapes. Exporte en MP4 via l'exporteur FFmpeg.
  ```

### 6. three.js : 3D dans le navigateur

- **Lien** : https://github.com/mrdoob/three.js
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 121 400 · 17/12/2026
- **Ce que ça fait** : la bibliothèque 3D JavaScript de référence (WebGL/WebGPU).
- **Quand le choisir** : quand l'objet a un volume à montrer (produit en rotation, scène 3D) et que tu peux accepter un rendu plus lent sans GPU.
- **Installation** :
  ```bash
  npm install three
  ```
- **Prompt à copier** :
  ```text
  Construis une scène three.js : [mon objet] en orbite autour d'une
  caméra, éclairage doux, fond neutre. Anime 15 secondes et rends en
  1080p (via Remotion ou capture frame par frame).
  ```

### 7. GSAP : animation JavaScript haute performance

- **Lien** : https://github.com/greensock/GSAP
- **Licence** : GreenSock Standard License (« no charge », pas une licence OSI)
- **Étoiles / dernier commit** : ≈ 32 400 · 04/11/2026
- **Ce que ça fait** : anime n'importe quoi en JS (CSS, SVG, canvas, WebGL), avec une timeline et des plugins comme ScrollTrigger.
- **Quand le choisir** : pour des micro-interactions, des scroll-stories ou des animations web fines, souvent combiné à HyperFrames pour le rendu vidéo.
- **Installation** :
  ```bash
  npm install gsap
  ```
- **Prompt à copier** :
  ```text
  Anime [mes éléments] avec une timeline GSAP : apparition en
  stagger, puis [l'action clé] en ease "power2.out". Capture le
  résultat en vidéo (HyperFrames ou enregistrement d'écran).
  ```

### 8. Motion : animation React (ex-Framer Motion)

- **Lien** : https://github.com/motiondivision/motion
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 36 800 · 15/12/2026
- **Ce que ça fait** : une bibliothèque d'animation moderne pour React et JavaScript (l'ex-Framer Motion).
- **Quand le choisir** : pour animer des interfaces et composants React (transitions, drag, layout) dans une app web ou un rendu vidéo.
- **Installation** :
  ```bash
  npm install motion
  ```
- **Prompt à copier** :
  ```text
  Anime [mon composant] en React avec Motion : transition spring,
  stagger sur la liste, layout animation quand [l'état] change.
  Importe depuis "motion/react".
  ```

### 9. Manim : animations mathématiques explicatives

- **Lien** : https://github.com/ManimCommunity/manim
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 44 300 · 16/12/2026
- **Ce que ça fait** : un framework Python pour créer des animations mathématiques et scientifiques précises (celui de 3Blue1Brown).
- **Quand le choisir** : pour expliquer un algorithme, une formule, un concept quantitatif, quand la précision géométrique compte.
- **Installation** :
  ```bash
  pip install manim
  ```
- **Prompt à copier** :
  ```text
  Écris une scène Manim qui explique [mon concept] en 30 secondes :
  [l'objet] se construit, puis [la transformation] s'anime.
  Rends en 1080p avec `manim render`.
  ```

### 10. FFmpeg : la boîte à outils vidéo

- **Lien** : https://github.com/FFmpeg/FFmpeg
- **Licence** : LGPL-2.1+ / GPL-2.0+ selon la configuration de build
- **Étoiles / dernier commit** : ≈ 69 700 · 17/12/2026
- **Ce que ça fait** : encode, monte, assemble, sous-titre et convertit tout flux vidéo/audio en ligne de commande.
- **Quand le choisir** : pour assembler, recadrer, incruster et encoder : c'est la couche finale de presque tous les rendus de cette liste.
- **Installation** :
  ```bash
  sudo apt install ffmpeg        # Debian/Ubuntu
  brew install ffmpeg            # macOS
  ```
- **Prompt à copier** :
  ```text
  Assemble [mes clips] avec FFmpeg : coupes à [t1] et [t2], fondu
  d'entrée, sous-titres brûlés, sortie H.264 yuv420p 1080p AAC 48 kHz.
  Contrôle le résultat avec ffprobe.
  ```

### 11. Whisper : transcription et sous-titres

- **Lien** : https://github.com/openai/whisper
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 114 950 · 31/08/2026
- **Ce que ça fait** : reconnaissance vocale robuste (transcription + horodatage), en local.
- **Quand le choisir** : pour générer des sous-titres ou un script à partir d'une voix off, avant de monter la vidéo.
- **Installation** :
  ```bash
  pip install -U openai-whisper
  ```
- **Prompt à copier** :
  ```text
  Transcrit [mon audio] en sous-titres avec Whisper, timestamps
  précis, sortie .srt ou .vtt. Utilise le modèle "small" ou
  "medium" selon la qualité voulue.
  ```

### 12. motion-design-skill : les principes du mouvement

- **Lien** : https://github.com/LottieFiles/motion-design-skill
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 4 640 · 23/11/2026
- **Ce que ça fait** : enseigne à l'agent les principes universels du motion design (timing, easing, chorégraphie, principes Disney adaptés à l'UI), avant d'écrire la moindre ligne.
- **Quand le choisir** : quand l'animation doit être *juste* (rythme, intention), quel que soit l'outil de rendu derrière.
- **Installation** :
  ```bash
  npx skills add LottieFiles/motion-design-skill
  ```
- **Prompt à copier** :
  ```text
  Utilise motion-design-skill pour choisir le timing et l'easing de
  [mon animation] avant de l'écrire. Justifie chaque choix de durée
  et de courbe, puis implémente.
  ```

### 13. Lottie-web : animations After Effects dans le web

- **Lien** : https://github.com/airbnb/lottie-web
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 33 090 · 01/09/2025
- **Ce que ça fait** : joue des animations exportées d'After Effects (JSON Bodymovin) dans le web, iOS et Android.
- **Quand le choisir** : pour réutiliser des animations vectorielles existantes ou en lire dans une app, sans les refaire en code.
- **Installation** :
  ```bash
  npm install lottie-web
  ```
- **Prompt à copier** :
  ```text
  Charge [mon animation Lottie .json] avec lottie-web et joue-la en
  boucle, vitesse 1×, en contrôlant [la boucle / le segment].
  ```

### 14. Anime.js : moteur d'animation léger

- **Lien** : https://github.com/juliangarnier/anime
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 76 000 · 16/12/2026
- **Ce que ça fait** : un moteur d'animation rapide et léger pour CSS, SVG, HTML, WebGL et Canvas2D.
- **Quand le choisir** : pour des animations web ponctuelles et performantes sans dépendance lourde.
- **Installation** :
  ```bash
  npm install animejs
  ```
- **Prompt à copier** :
  ```text
  Anime [mes éléments] avec anime.js : timeline, stagger, easing
  "easeOutElastic". Importe depuis "animejs" et capture le rendu.
  ```

### 15. Brag : une vidéo de lancement depuis ton projet

- **Lien** : https://github.com/latent-spaces/brag
- **Licence** : MIT
- **Étoiles / dernier commit** : ≈ 24 370 · 16/12/2026
- **Ce que ça fait** : transforme le projet que tu viens de coder en une courte vidéo de lancement, en une commande.
- **Quand le choisir** : pour « se vanter » rapidement d'un projet : teaser de lancement sans écrire le film à la main.
- **Installation** :
  ```bash
  npx skills add https://github.com/latent-spaces/brag --skill brag
  ```
- **Prompt à copier** :
  ```text
  Génère une vidéo de lancement de mon projet avec brag : pointe sur
  [le dépôt / le site], 15 secondes, format 16:9.
  ```

### 16. Herk Edit Kit : montage vidéo pour Codex et Claude Code

- **Lien** : https://github.com/nateherkai/herk-edit-kit
- **Licence** : MIT (fichier LICENSE à la racine)
- **Étoiles / dernier commit** : ≈ 3 640 · 14/10/2026
- **Ce que ça fait** : 15 skills de montage (coupes pilotées par le script, sous-titres, storytelling, 406 cartes motion) au-dessus d'HyperFrames, pour éditer reels et Shorts.
- **Quand le choisir** : pour du montage de vrais rushs (podcast, captation) avec une voix éditoriale déjà réglée, plutôt que de la génération from scratch.
- **Installation** :
  ```bash
  git clone https://github.com/nateherkai/herk-edit-kit.git
  cd herk-edit-kit && npm ci && npm run setup
  ```
- **Prompt à copier** :
  ```text
  Utilise edit-video pour monter mon enregistrement à [chemin local].
  Resserre les temps morts, montre-moi les coupes proposées, et
  applique le style graph-paper sombre avec cartes de verre.
  ```

---

## Quelle méthode pour quel film

[![Les six affiches de Kairn](films/Kairn.jpg)](films/README.md)

Clique sur un temps pour ouvrir le MP4 correspondant, ou sur la méthode pour lire son making-of.

| Méthode et fabrication | Film | Rendu 16:9 | Rendu 9:16 |
|---|---|---:|---:|
| [HyperFrames](films/01-hyperframes/MAKING.md) | Le départ · 15 s | [94.49 s](films/01-hyperframes/film.mp4) | [116.51 s](films/01-hyperframes/film-9x16.mp4) |
| [Cinetic](films/02-cinetic/MAKING.md) | La montée · 20 s | [143.27 s](films/02-cinetic/film.mp4) | [88.45 s](films/02-cinetic/film-9x16.mp4) |
| [Remotion](films/03-remotion/MAKING.md) | Les chiffres · 15 s | [98.91 s](films/03-remotion/film.mp4) | [115.76 s](films/03-remotion/film-9x16.mp4) |
| [three.js](films/04-three/MAKING.md) | La balise · 15 s | [170.99 s](films/04-three/film.mp4) | [219.61 s](films/04-three/film-9x16.mp4) |
| [GSAP](films/05-gsap/MAKING.md) | Le sentier qui se trace · 10 s | [186.73 s](films/05-gsap/film.mp4) | [247.03 s](films/05-gsap/film-9x16.mp4) |
| [FFmpeg](films/06-ffmpeg/MAKING.md) | Le montage · 15 s | [16.8 s](films/06-ffmpeg/film.mp4) | [18.02 s](films/06-ffmpeg/film-9x16.mp4) |

Temps muraux des exports retenus, sur VPS Linux à 8 processeurs logiques sans GPU dédié. Les rendus ont parfois partagé le processeur. Chronomètre de `render.py` : préparation de la scène, calcul des images, encodage, normalisation et multiplexage. Le 01 inclut aussi le lint et le contrôle strict ; le 06 inclut le dessin des trois images. Hors installation, écriture, composition musicale, essais, extraction des affiches et vérifications finales. Les films diffèrent : ces mesures ne classent pas la vitesse intrinsèque des moteurs.

Pour une carte animée, commence par HyperFrames. Pour une interface et une caméra coordonnées, essaie Cinetic. Si seuls les chiffres varient, Remotion suffit. Réserve three.js au volume, GSAP à une animation web et FFmpeg aux coupes ou aux textes sur images fixes.
