# La montée · Cinetic

[Regarder en paysage](film.mp4) · [Portrait](film-9x16.mp4) · [Affiche](poster.jpg)

![La montée](poster.jpg)

## Prompt du brief utilisé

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

Ce texte a servi de consigne à l’agent. La scène et la musique ont été programmées localement, sans envoi du prompt à un générateur vidéo.

## Fabrication et limites

La même surface est échantillonnée en 41 sections. Le changement de projection soulève le relief, puis ramène le trajet à plat. Les contrôles et les calculs sont mis en scène, pas reliés à un service. La caméra est simulée par projection SVG, pas par un moteur géographique. Voir aussi [découpage](BEATS.md), [brief](BRIEF.md) et [crédits](CREDITS.md).

[Environnement et reproduction](../REFAIRE.md) · commande depuis une copie sans exports : `uv run --with numpy --with pillow python render.py 2 "$WORK"`. Conserver les fichiers communs du dossier parent.

## Mesures

20 s · 600 images à 30 i/s · H.264 yuv420p · AAC stéréo 48 kHz. Temps mural par format sur VPS sans carte graphique dédiée, mixage inclus. Voir le [protocole](../README.md#mesures).

| Fichier | Rendu | Octets | LUFS intégrés | dBTP |
|---|---:|---:|---:|---:|
| [film.mp4](film.mp4) | 143.27 s | 10 347 797 | -16.18 | -2.58 |
| [film-9x16.mp4](film-9x16.mp4) | 88.45 s | 6 824 145 | -16.18 | -2.58 |
