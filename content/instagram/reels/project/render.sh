#!/usr/bin/env bash
# Rendert de reels naar ../ (H.264, 1080x1920, 30 fps, zonder audio).
# Gebruik: ./render.sh [compositie-id ...]
set -e
cd "$(dirname "$0")"
B=${BROWSER:-/opt/pw-browsers/chromium_headless_shell}
declare -A OUT=(
  [reel-1]=2026-12-08_reel-1.mp4
  [reel-1-zonder-ingredienten]=2026-12-08_reel-1_zonder-ingredienten.mp4
  [reel-2]=2026-12-11_reel-2.mp4
  [reel-3]=2026-12-15_reel-3.mp4
  [reel-4]=2026-12-18_reel-4.mp4
)
IDS=("$@"); [ ${#IDS[@]} -eq 0 ] && IDS=(reel-1 reel-1-zonder-ingredienten reel-2 reel-3 reel-4)
for id in "${IDS[@]}"; do
  npx remotion render src/index.ts "$id" "../${OUT[$id]}" --codec=h264 --crf=28 --muted \
    --pixel-format=yuv420p --browser-executable="$B" --log=error
done
