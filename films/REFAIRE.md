# Refaire un film localement

Le plus léger : pour le **06**, il suffit de FFmpeg avec libx264, AAC et drawtext, de Python avec NumPy et Pillow, et de la famille Liberation Sans. Sur Linux, depuis `films/` :

```bash
# Préserver les exports : le lanceur refuse d’écraser un MP4.
# Versions testées : NumPy 2.5.5 et Pillow 13.0.0.
BASE=$(mktemp -d)
mkdir "$BASE/sources" "$BASE/travail"
cp -r [0-9][0-9]-*/ "$BASE/sources/"
cp render.py capture.cjs "$BASE/sources/"
cd "$BASE/sources"
mkdir -p "$BASE/originaux"
for d in [0-9][0-9]-*/; do
  mkdir -p "$BASE/originaux/$d"
  mv "$d"/*.mp4 "$d"/poster.jpg "$BASE/originaux/$d"
done
uv run --with numpy --with pillow python render.py 6 "$BASE/travail"
```

Les sorties sont dans la **copie** `$BASE/sources/06-ffmpeg/`. Pour un seul format, ajouter `h` ou `v` en dernier argument. Le poster est tiré de la version horizontale. Les dessins fixes intermédiaires sont conservés dans le répertoire de travail.

## Les cinq autres films

Installation commune de confort (pas besoin d’installer six fois les bibliothèques). Utiliser un **nouveau dossier dédié**, jamais un projet Cinetic existant : le lanceur du 02 remplace `src/films.ts` et `src/films/main/Film.tsx` dans le projet de travail. Utiliser Node compatible avec les outils (testé avec Node 26), FFmpeg 6.1 avec ffprobe, Liberation Sans et uv. Préparer les dépendances avant de travailler hors ligne. Le kit est celui de [Cinetic v3.0.0](https://github.com/Leonxlnx/cinetic/tree/ba59853731b5c1a8053fcdc979120f62921ce040), sous-dossier `cinetic/kit` contenant `scripts/new-film.mjs`. `KIT` doit désigner ce dossier local, pas le dossier de destination.

```bash
# Depuis la copie de films/ préparée ci-dessus, dans le même shell :
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_NO_UPDATE_CHECK=1
export WORK="$BASE/studio"
node "${KIT:?indiquer le chemin du kit}/scripts/new-film.mjs" "$WORK" --name Kairn --no-install
(
  cd "$WORK" && npm install --no-audit --no-fund gsap@3.15.1 playwright@1.65.1 && npx playwright install chromium
)
# Pour le 01 uniquement : CLI HyperFrames 0.10.46 installée localement.
npm install --prefix "$BASE/hf" --no-audit --no-fund hyperframes@0.10.46
export HF="$BASE/hf/node_modules/.bin/hyperframes"
# Indiquer le chemin absolu du binaire chrome-headless-shell installé par Playwright.
export CINETIC_BROWSER="${CHROME_SHELL:?indiquer le binaire Chrome headless shell}"
export HYPERFRAMES_BROWSER_PATH="$CINETIC_BROWSER"
uv run --with numpy --with pillow python render.py 2 "$WORK"
```

Remplacer `2` par le numéro voulu, sans zéro initial. Le 01 utilise le HTML avec dimensions injectées à la construction et le script GSAP copié en local ; le 02 emploie la bibliothèque de mouvement et le moteur `frames.mjs` du projet neuf ; le 03 passe directement par la CLI Remotion (4.0.545). Les 04 et 05 n’utilisent dans le projet de travail que `node_modules` (three 0.186.0 ou GSAP et Playwright). `capture.cjs` avance par pas de 1/30 s, indépendamment de la vitesse de lecture du navigateur. Les implémentations GPU, les polices résolues et les versions de l’encodeur peuvent modifier les pixels.

## Son et sources

`render.py` contient six arrangements déterministes : oscillateurs, modulation de phase, percussion synthétique et enveloppes, stéréo à 48 kHz. Aucune piste empruntée, aucune voix. Le mixage final emploie le même filtre loudnorm, puis un encodage AAC, sans recompression de l’image. Illustrations, maquettes, géométrie, motifs et sons créés pour ces films ; pas de tuiles cartographiques téléchargées ni de captures d’un produit existant. Les chiffres et les itinéraires ne sont pas des indications de navigation. Polices non redistribuées : Liberation Sans et Inter (SIL OFL). Les licences des outils restent distinctes de celle des textes du dépôt.
