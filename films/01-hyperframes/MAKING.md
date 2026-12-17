# Le départ · HyperFrames

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![Le départ](poster.jpg)

## Prompt du brief utilisé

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

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

La carte est un SVG découpé par un masque. Une transformation horizontale ouvre les plis ; le tracé est révélé par sa longueur, puis le halo du voyant pulse. Le zoom final déborde volontairement du cadre. Il simule un dépliage, pas une feuille en 3D. Le contrôle strict porte sur la composition muette, avant ajout de la musique.

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 1 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

15 s · 450 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 94.49 s | 4 516 279 | -16.30 | -3.79 |
| [film-9x16.mp4](film-9x16.mp4) | 116.51 s | 4 333 954 | -16.30 | -3.79 |
