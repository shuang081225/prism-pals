#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
trap 'rm -f .atlas.png' EXIT
node render.cjs | ffmpeg -loglevel error -y -f image2pipe -vcodec mjpeg -r 30 -i - \
  -c:v libx264 -threads 4 -crf 15 -pix_fmt yuv420p -movflags +faststart Ocean-Motion.mp4
node webp.cjs
test "$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of default=nw=1:nk=1 Ocean-Motion.mp4)" = 420
