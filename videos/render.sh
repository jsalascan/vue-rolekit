#!/usr/bin/env bash
# Renderiza las escenas de videos/scenes a ../public/videos (MP4 + póster JPG).
# Uso: ./render.sh [id ...]   (sin argumentos, todas)
# Necesita Chrome: HYPERFRAMES_BROWSER_PATH, o el de Playwright si está instalado.
set -euo pipefail
cd "$(dirname "$0")"
export HYPERFRAMES_FFMPEG_PATH="${HYPERFRAMES_FFMPEG_PATH:-$(node -p "require('ffmpeg-static')")}"
export HYPERFRAMES_FFPROBE_PATH="${HYPERFRAMES_FFPROBE_PATH:-$(node -p "require('ffprobe-static').path")}"
if [[ -z "${HYPERFRAMES_BROWSER_PATH:-}" ]]; then
  shell=$(ls -d "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | tail -1 || true)
  [[ -n "$shell" ]] && export HYPERFRAMES_BROWSER_PATH="$shell"
fi
QUALITY="${QUALITY:-looks}"
out=../public/videos
mkdir -p "$out" out
node sync-assets.mjs
ids=("$@")
if [[ ${#ids[@]} -eq 0 ]]; then
  for f in scenes/*.html; do ids+=("$(basename "$f" .html)"); done
fi
for id in "${ids[@]}"; do
  echo "▶ $id"
  # Un solo worker: el director avanza el guion en orden, fotograma a fotograma.
  # Se renderiza en out/ (HyperFrames deja ahí su carpeta de trabajo) y se copia a public/.
  # HyperFrames renderiza el index.html del proyecto: se genera uno temporal desde la escena.
  sed 's#\.\./\(engine\|assets\)/#\1/#g' "scenes/$id.html" > index.html
  npx hyperframes render . -o "out/$id.mp4" -q "$QUALITY" --workers 1 --fps 30
  rm -f index.html
  cp "out/$id.mp4" "$out/$id.mp4"
  poster_at=$(node -e "const s=require('fs').readFileSync('scenes/$id.html','utf8');const m=s.match(/data-poster=\"([\d.]+)\"/);console.log(m?m[1]:'3')")
  "$HYPERFRAMES_FFMPEG_PATH" -loglevel error -y -ss "$poster_at" -i "$out/$id.mp4" -frames:v 1 -vf scale=1280:-2 -q:v 4 "$out/$id.jpg"
done
