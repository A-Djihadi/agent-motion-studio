# La balise · three.js

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![La balise](poster.jpg)

## Prompt du brief utilisé

```text
Construis une scène three.js : une balise de sentier stylisée (poteau,
panneau directionnel, pastille lumineuse) au centre. Caméra en orbite
lente autour de l'objet, éclairage doux, fond dégradé neutre.

Anime 15 secondes et rends en 16:9 (1920×1080), soit via Remotion
(three.js dans une composition), soit par capture frame par frame.
Aucune marque réelle, aucune texture de produit existant.
```

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

Le panneau extrudé, le poteau et le cairn sont modélisés dans three.js. La caméra décrit un arc pour que la face fléchée reste visible. Le WebGL logiciel rend un carré central de 1080 px ; le fond, l’ombre de contact et le halo sont composés en 2D. Pas de ray tracing ni de texture photo.

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 4 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

15 s · 450 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 170.99 s | 1 902 930 | -15.90 | -3.74 |
| [film-9x16.mp4](film-9x16.mp4) | 219.61 s | 1 923 903 | -15.90 | -3.74 |
