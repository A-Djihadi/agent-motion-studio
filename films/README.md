# Films de démonstration

Six films de démonstration, **un par méthode clé**, que l'agent (`monteur`) fabrique ensuite. Chaque film prouve une méthode de la liste du `README.md`.

## Sujet commun : « Kairn »

**Produit fictif**, inventé pour ce dépôt — aucune marque réelle, aucun lien avec Le Juste Frip ni avec un produit tiers. Ne pas le rechercher, il n'existe pas.

**Kairn** est une application de randonnée hors-ligne : elle télécharge les cartes avant le départ, calcule le dénivelé et le temps de marche, et balise le sentier même sans réseau. Le slogan : *« Le sentier, même sans barre. »*

Chaque film reprend ce même univers (cartes, courbes de niveau, balises, dénivelé) mais sous un angle et avec une méthode différents. Modèle de référence : [cinetic-films](https://github.com/Leonxlnx/cinetic-films) — chaque film livre son code source en plus du MP4.

> **Règle commune à tous les films** : aucun logo ni nom de marque réelle, aucune image d'un produit existant. Le nom « Kairn », le slogan et les visuels sont des créations originales de ce dépôt.

---

## 1. « Le départ » — HyperFrames

- **Brief** : teaser social de 15 secondes. Une carte se déplie, un tracé se dessine, la balise « hors-ligne » s'allume. Titre « Le sentier, même sans barre » en fin. Rythme court, musique discrète, captions optionnelles.
- **Durée** : 15 s
- **Formats** : 9:16 (1080×1920) et 16:9 (1920×1080)
- **Prompt à donner à l'agent** :
  ```text
  Utilise /hyperframes pour créer un teaser de 15 secondes pour l'app
  fictive « Kairn » (randonnée hors-ligne). Slogan : « Le sentier,
  même sans barre. »

  Séquence : une carte se déplie (fondu + zoom), un tracé de sentier
  se dessine en ligne, une balise « hors-ligne » s'allume (glow), puis
  le slogan apparaît en titre animé sur fond de carte.

  Rends en 9:16 (1080×1920) ET en 16:9 (1920×1080). Musique discrète,
  pas de voix. Vérifie avec `npx hyperframes lint` avant de rendre.
  ```

## 2. « La montée » — Cinetic

- **Brief** : film de lancement de 20 secondes, rythme cinématique. La caméra longe une carte en relief, s'arrête sur le chiffre du dénivelé, puis la balise s'allume. Montre comment « Kairn » calcule avant le départ.
- **Durée** : 20 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt à donner à l'agent** :
  ```text
  Utilise $cinetic-studio pour faire un film de lancement de 20
  secondes pour « Kairn », une app de randonnée hors-ligne (produit
  fictif). Slogan : « Le sentier, même sans barre. »

  Montre comment la carte se télécharge avant le départ, puis le
  dénivelé (+850 m) et le temps de marche (3 h 40) se calculent à
  l'écran. Termine sur la balise « hors-ligne » qui s'allume.

  Livre le film avec musique, effets, crédits et source éditable.
  Formats 16:9 (1920×1080) et 9:16 (1080×1920).
  ```

## 3. « Les chiffres » — Remotion

- **Brief** : démo produit pilotée par les données, 15 secondes. Les nombres s'animent (dénivelé, kilomètres, pourcentage de sentier couvert) avec des springs, sur un fond de carte statique. Idéal pour montrer un rendu 100 % code.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt à donner à l'agent** :
  ```text
  Crée une composition Remotion de 15 secondes pour « Kairn » (app de
  randonnée hors-ligne, produit fictif). 30 fps, fond de carte statique
  et neutre.

  Anime trois chiffres en springs qui se comptent : dénivelé +850 m,
  distance 12,4 km, couverture hors-ligne 100 %. Chaque chiffre apparaît
  à tour de rôle, puis un texte de fin « Le sentier, même sans barre. ».

  Rends en 16:9 (1920×1080) et 9:16 (1080×1920) via
  `npx remotion render`. Contrôle l'export.
  ```

## 4. « La balise » — three.js

- **Brief** : 15 secondes, un seul objet 3D : une balise de sentier (forme simple : poteau + panneau + pastille lumineuse) en orbite lente. Le volume raconte l'objet ; fond dégradé neutre, éclairage doux.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080) — le 9:16 en recadrage si demandé
- **Prompt à donner à l'agent** :
  ```text
  Construis une scène three.js : une balise de sentier stylisée (poteau,
  panneau directionnel, pastille lumineuse) au centre. Caméra en orbite
  lente autour de l'objet, éclairage doux, fond dégradé neutre.

  Anime 15 secondes et rends en 16:9 (1920×1080), soit via Remotion
  (three.js dans une composition), soit par capture frame par frame.
  Aucune marque réelle, aucune texture de produit existant.
  ```

## 5. « Le sentier qui se trace » — GSAP

- **Brief** : micro-animation web de 10 secondes. Un tracé de sentier se dessine en SVG (stroke), une balise apparaît en fin, le tout en easing maîtrisé. Capture d'écran en vidéo. Montre GSAP sans dépendance lourde.
- **Durée** : 10 s
- **Formats** : 16:9 (1920×1080)
- **Prompt à donner à l'agent** :
  ```text
  Anime un tracé de sentier en SVG avec GSAP : le stroke se dessine
  (strokeDashoffset), puis une balise apparaît en fin de tracé en
  "power2.out", puis le slogan « Le sentier, même sans barre. » en
  fondu.

  Durée totale 10 secondes. Capture le résultat en vidéo 16:9
  (1920×1080) via HyperFrames ou un enregistrement d'écran propre.
  Produit fictif « Kairn », aucune marque réelle.
  ```

## 6. « Le montage » — FFmpeg

- **Brief** : un film assemblé uniquement avec FFmpeg, 15 secondes. Trois plans fixes générés par l'agent (carte, courbes de niveau, balise), coupes au rythme, fondu d'entrée, sous-titres brûlés « téléchargé → calculé → balisé ». Montre la couche d'assemblage/encodage.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt à donner à l'agent** :
  ```text
  Assemble un film de 15 secondes pour « Kairn » avec FFmpeg à partir
  de trois plans fixes (carte, courbes de niveau, balise) que tu
  produis d'abord en images statiques.

  Montage : coupes à 0 s, 5 s et 10 s, fondu d'entrée, sous-titres
  brûlés « téléchargé », « calculé », « balisé » à chaque plan, slogan
  « Le sentier, même sans barre. » en fin.

  Sortie H.264 yuv420p, AAC 48 kHz, en 16:9 (1920×1080) et 9:16
  (1080×1920). Contrôle le résultat avec ffprobe. Produit fictif,
  aucune marque réelle.
  ```

---

## Livraison attendue

Pour chaque film : le MP4 (formats demandés) **et** le code source ou le projet qui le génère, dans un sous-dossier `films/<n>-<slug>/`. C'est le point commun avec `cinetic-films` : le film est reproductible, pas un fichier jetable.
