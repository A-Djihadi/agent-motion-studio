# Le montage · FFmpeg

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![Le montage](poster.jpg)

## Prompt du brief utilisé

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

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

Pillow produit les trois images fixes. FFmpeg seul les anime au montage : fondu, coupes à 5 et 10 secondes, texte brûlé avec drawtext et remplacement du dernier mot par la signature à 12,5 secondes. Les plans fixes sont intentionnels ; changer la police peut déplacer les sous-titres.

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 6 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

15 s · 450 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 16.8 s | 636 030 | -16.04 | -3.16 |
| [film-9x16.mp4](film-9x16.mp4) | 18.02 s | 633 356 | -16.04 | -3.16 |
