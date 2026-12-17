# Le sentier qui se trace · GSAP

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![Le sentier qui se trace](poster.jpg)

## Prompt du brief utilisé

```text
Anime un tracé de sentier en SVG avec GSAP : le stroke se dessine
(strokeDashoffset), puis une balise apparaît en fin de tracé en
"power2.out", puis le slogan « Le sentier, même sans barre. » en
fondu.

Durée totale 10 secondes. Capture le résultat en vidéo 16:9
(1920×1080) via HyperFrames ou un enregistrement d'écran propre.
Produit fictif « Kairn », aucune marque réelle.
```

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

Une timeline GSAP en pause pilote la longueur visible du trait et le point mobile. La balise apparaît en power2.out, puis vient la signature. Deux chemins SVG distincts évitent de rogner le parcours. La capture Playwright avance image par image : son temps mural ne mesure pas les performances de lecture sur le Web.

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 5 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

10 s · 300 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 186.73 s | 903 912 | -15.95 | -3.72 |
| [film-9x16.mp4](film-9x16.mp4) | 247.03 s | 963 142 | -15.95 | -3.72 |
