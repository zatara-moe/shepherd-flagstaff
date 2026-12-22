#!/usr/bin/env bash
# Makes the picture beside each page heading (public/img/art/*-top.webp).
# The empty night around the drawing is trimmed away, so every picture has the
# same height, sits flush with the right edge of the page, and is never cropped
# by the browser. Needs ImageMagick. Run it after adding or changing a picture:
#   scripts/make_header_art.sh
set -euo pipefail
cd "$(dirname "$0")/../public/img/art"
H=464 # twice the size it shows at
make_one() {
  local f="$1" name box
  name="${f%.webp}"
  case "$name" in
    # Tall or faint scenes: pick the part that tells the story, and fade its edges.
    snow-road-flagstaff) box=502x400+0+170 ;;
    flood-sandbags-flagstaff) box=500x400+0+130 ;;
    wildfire-flagstaff) box=502x430+0+60 ;;
    hard-hours-lantern) box=620x500+140+300 ;;
    fire-flood-snow-flagstaff) box=1000x602+0+0 ;;
    *) box=""
       # The drawing itself, ignoring faint stars and specks.
       local trim; trim=$(convert "$f" -colorspace Gray -blur 0x3 -threshold 16% -format '%@' info:) ;;
  esac
  if [ -n "$box" ]; then
    convert "$f" -crop "$box" +repage -resize "x$H" \
      \( +clone -fill white -colorize 100 -bordercolor black -shave 34x34 -border 34 -blur 0x16 \) \
      -compose CopyOpacity -composite -background '#16181a' -alpha remove -quality 82 "$name-top.webp"
  else
    convert "$f" -crop "$trim" +repage -resize "720x$H" -background '#16181a' -gravity center -extent "x$H" -quality 82 "$name-top.webp"
  fi
}
for f in *.webp; do case "$f" in *-sm.webp|*-top.webp) ;; *) make_one "$f" & ;; esac; done
wait
