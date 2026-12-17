# Films de démonstration

Chaque affiche ouvre le film paysage. Les douze exports sont en H.264 à 30 i/s, avec musique originale en AAC 48 kHz. Pour le code commun et les commandes, voir [Refaire un film](REFAIRE.md).

| Aperçu | Films et projets |
|---|---|
| [![Le départ](01-hyperframes/poster.jpg)](01-hyperframes/film.mp4) | **Le départ** · HyperFrames · 15 s<br>[Paysage](01-hyperframes/film.mp4) · [Portrait](01-hyperframes/film-9x16.mp4) · [Source](01-hyperframes/) · [Fabrication](01-hyperframes/MAKING.md) |
| [![La montée](02-cinetic/poster.jpg)](02-cinetic/film.mp4) | **La montée** · Cinetic · 20 s<br>[Paysage](02-cinetic/film.mp4) · [Portrait](02-cinetic/film-9x16.mp4) · [Source](02-cinetic/) · [Fabrication](02-cinetic/MAKING.md) |
| [![Les chiffres](03-remotion/poster.jpg)](03-remotion/film.mp4) | **Les chiffres** · Remotion · 15 s<br>[Paysage](03-remotion/film.mp4) · [Portrait](03-remotion/film-9x16.mp4) · [Source](03-remotion/) · [Fabrication](03-remotion/MAKING.md) |
| [![La balise](04-three/poster.jpg)](04-three/film.mp4) | **La balise** · three.js · 15 s<br>[Paysage](04-three/film.mp4) · [Portrait](04-three/film-9x16.mp4) · [Source](04-three/) · [Fabrication](04-three/MAKING.md) |
| [![Le sentier qui se trace](05-gsap/poster.jpg)](05-gsap/film.mp4) | **Le sentier qui se trace** · GSAP · 10 s<br>[Paysage](05-gsap/film.mp4) · [Portrait](05-gsap/film-9x16.mp4) · [Source](05-gsap/) · [Fabrication](05-gsap/MAKING.md) |
| [![Le montage](06-ffmpeg/poster.jpg)](06-ffmpeg/film.mp4) | **Le montage** · FFmpeg · 15 s<br>[Paysage](06-ffmpeg/film.mp4) · [Portrait](06-ffmpeg/film-9x16.mp4) · [Source](06-ffmpeg/) · [Fabrication](06-ffmpeg/MAKING.md) |

## Mesures

Temps muraux des exports retenus, sur VPS Linux à 8 processeurs logiques sans GPU dédié. Les rendus ont parfois partagé le processeur. Chronomètre de `render.py` : préparation de la scène, calcul des images, encodage, normalisation et multiplexage. Le 01 inclut aussi le lint et le contrôle strict ; le 06 inclut le dessin des trois images. Hors installation, écriture, composition musicale, essais, extraction des affiches et vérifications finales. Les films diffèrent : ces mesures ne classent pas la vitesse intrinsèque des moteurs.

| Méthode et fabrication | Film | Rendu 16:9 | Rendu 9:16 |
|---|---|---:|---:|
| [HyperFrames](01-hyperframes/MAKING.md) | Le départ · 15 s | [94.49 s](01-hyperframes/film.mp4) | [116.51 s](01-hyperframes/film-9x16.mp4) |
| [Cinetic](02-cinetic/MAKING.md) | La montée · 20 s | [143.27 s](02-cinetic/film.mp4) | [88.45 s](02-cinetic/film-9x16.mp4) |
| [Remotion](03-remotion/MAKING.md) | Les chiffres · 15 s | [98.91 s](03-remotion/film.mp4) | [115.76 s](03-remotion/film-9x16.mp4) |
| [three.js](04-three/MAKING.md) | La balise · 15 s | [170.99 s](04-three/film.mp4) | [219.61 s](04-three/film-9x16.mp4) |
| [GSAP](05-gsap/MAKING.md) | Le sentier qui se trace · 10 s | [186.73 s](05-gsap/film.mp4) | [247.03 s](05-gsap/film-9x16.mp4) |
| [FFmpeg](06-ffmpeg/MAKING.md) | Le montage · 15 s | [16.8 s](06-ffmpeg/film.mp4) | [18.02 s](06-ffmpeg/film-9x16.mp4) |

## Sujet commun : « Kairn »

**Produit fictif**, inventé pour ce dépôt, sans lien avec un produit tiers.

**Kairn** est une application de randonnée hors-ligne : elle télécharge les cartes avant le départ, calcule le dénivelé et le temps de marche, et balise le sentier même sans réseau. Le slogan : *« Le sentier, même sans barre. »*

Chaque film reprend ce même univers (cartes, courbes de niveau, balises, dénivelé) mais sous un angle et avec une méthode différents. Modèle de référence : [cinetic-films](https://github.com/Leonxlnx/cinetic-films), chaque film livre son code source en plus du MP4.

> **Règle commune à tous les films** : aucun logo ni nom de marque réelle, aucune image d'un produit existant. Le nom « Kairn », le slogan et les visuels sont des créations originales de ce dépôt.

---

## 1. « Le départ » : HyperFrames

- **Brief** : teaser social de 15 secondes. Une carte se déplie, un tracé se dessine, la balise « hors-ligne » s'allume. Titre « Le sentier, même sans barre » en fin. Rythme court, musique discrète, captions optionnelles.
- **Durée** : 15 s
- **Formats** : 9:16 (1080×1920) et 16:9 (1920×1080)
- **Prompt du brief** :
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

## 2. « La montée » : Cinetic

- **Brief** : film de lancement de 20 secondes, rythme cinématique. La caméra longe une carte en relief, s'arrête sur le chiffre du dénivelé, puis la balise s'allume. Montre comment « Kairn » calcule avant le départ.
- **Durée** : 20 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt du brief** :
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

## 3. « Les chiffres » : Remotion

- **Brief** : démo produit pilotée par les données, 15 secondes. Les nombres s'animent (dénivelé, kilomètres, pourcentage de sentier couvert) avec des springs, sur un fond de carte statique. Idéal pour montrer un rendu 100 % code.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt du brief** :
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

## 4. « La balise » : three.js

- **Brief** : 15 secondes, un seul objet 3D : une balise de sentier (forme simple : poteau + panneau + pastille lumineuse) en orbite lente. Le volume raconte l'objet ; fond dégradé neutre, éclairage doux.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080), le 9:16 en recadrage si demandé
- **Prompt du brief** :
  ```text
  Construis une scène three.js : une balise de sentier stylisée (poteau,
  panneau directionnel, pastille lumineuse) au centre. Caméra en orbite
  lente autour de l'objet, éclairage doux, fond dégradé neutre.

  Anime 15 secondes et rends en 16:9 (1920×1080), soit via Remotion
  (three.js dans une composition), soit par capture frame par frame.
  Aucune marque réelle, aucune texture de produit existant.
  ```

## 5. « Le sentier qui se trace » : GSAP

- **Brief** : micro-animation web de 10 secondes. Un tracé de sentier se dessine en SVG (stroke), une balise apparaît en fin, le tout en easing maîtrisé. Capture d'écran en vidéo. Montre GSAP sans dépendance lourde.
- **Durée** : 10 s
- **Formats** : 16:9 (1920×1080)
- **Prompt du brief** :
  ```text
  Anime un tracé de sentier en SVG avec GSAP : le stroke se dessine
  (strokeDashoffset), puis une balise apparaît en fin de tracé en
  "power2.out", puis le slogan « Le sentier, même sans barre. » en
  fondu.

  Durée totale 10 secondes. Capture le résultat en vidéo 16:9
  (1920×1080) via HyperFrames ou un enregistrement d'écran propre.
  Produit fictif « Kairn », aucune marque réelle.
  ```

## 6. « Le montage » : FFmpeg

- **Brief** : un film assemblé uniquement avec FFmpeg, 15 secondes. Trois plans fixes générés par l'agent (carte, courbes de niveau, balise), coupes au rythme, fondu d'entrée, sous-titres brûlés « téléchargé → calculé → balisé ». Montre la couche d'assemblage/encodage.
- **Durée** : 15 s
- **Formats** : 16:9 (1920×1080) et 9:16 (1080×1920)
- **Prompt du brief** :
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
