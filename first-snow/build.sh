#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
src=$PWD
mkdir -p build
cd build
convert "$src/artwork.png" -depth 8 rgb:base.raw
sed -n 's/^<path d="\(.*\)"\/>/path "\1"/p' "$src/strands.svg" > draw.mvg
convert -size 990x650 xc:black -fill white -stroke white -strokewidth 2 -draw "$(cat draw.mvg)" -blur 0x1.25 -depth 8 mask.png
convert mask.png -depth 8 gray:mask.bin
g++ -std=c++17 -O3 "$src/render.cpp" -lz -o render
./render < base.raw | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1536x1024 -r 30 -i - \
  -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p' \
  -color_primaries bt709 -color_trc iec61966-2-1 -colorspace bt709 -color_range tv \
  -c:v libx264 -threads 5 -preset fast -crf 12 -movflags +faststart FirstSnow.mp4
for animation in FirstSnow.png FirstSnow.mp4; do
  test "$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 "$animation")" = 240
done
