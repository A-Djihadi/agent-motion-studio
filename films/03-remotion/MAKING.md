# Les chiffres · Remotion

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![Les chiffres](poster.jpg)

## Prompt du brief utilisé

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

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

Chaque intervalle de quatre secondes utilise un ressort amorti sans dépassement. La distance est stockée en dixièmes pour préserver la virgule. Le dernier plan dure trois secondes. Le fond est fixe, les trois valeurs viennent du tableau `metrics`, pas d’un GPS.

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 3 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

15 s · 450 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 98.91 s | 1 660 073 | -16.19 | -4.39 |
| [film-9x16.mp4](film-9x16.mp4) | 115.76 s | 1 512 085 | -16.19 | -4.39 |
