#!/usr/bin/env bash
# Rend les vidéos de la Saison 2 Love Infinity (vertical + carré), mixage final en deux passes (-14 LUFS, crête ≤ -1 dBTP).
set -e
mkdir -p out livrables/saison2
for id in ${@:-$(python3 -c "import json;print(' '.join(e['id'] for e in json.load(open('src/Saison2/plan.json'))['episodes']))")}; do
  for fmt in vertical carre; do
    c="$id-$fmt"
    npx remotion render "$c" "out/$c-raw.mp4" --crf=16 --audio-bitrate=320k --log=error
    dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "out/$c-raw.mp4")
    m=$(ffmpeg -hide_banner -i "out/$c-raw.mp4" -t "$dur" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
    get() { echo "$m" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
    af="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true"
    ffmpeg -y -loglevel error -i "out/$c-raw.mp4" -t "$dur" -c:v copy -af "$af" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "livrables/saison2/$c.mp4"
    echo "ok $c"
  done
done
