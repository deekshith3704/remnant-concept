#!/usr/bin/env bash
# Prepare a scene video for the web:
#   - patches the sparkle watermark (bottom-right) with nearby texture
#   - makes a seamless loop (crossfades the end into the start)
#   - strips audio, encodes 1080p + 720p, and saves a poster frame
# Usage: scripts/prep-scene.sh <raw video> <output name, e.g. scene-02> [patch dx] [patch dy]
#   dx/dy: where to sample the patch from, relative to the watermark (default -140,0 = just left)
set -euo pipefail
IN="$1"; NAME="$2"; DX="${3:--140}"; DY="${4:-0}"
OUT="$(dirname "$0")/../public/media"
mkdir -p "$OUT"

FX="[0]split[a][b];[b]crop=140:140:$((1675 + DX)):$((835 + DY)),format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip((70-hypot(X-70,Y-70))/22,0,1)'[p];[a][p]overlay=1675:835,format=yuv420p,split[m][n];[m]trim=start=1,setpts=PTS-STARTPTS[t];[n]trim=end=1,setpts=PTS-STARTPTS[h];[t][h]xfade=transition=fade:duration=1:offset=5.93,format=yuv420p,split[o1a][o2];[o1a]scale=1600:-2[o1];[o2]scale=1280:-2[o3]"

ffmpeg -v error -y -i "$IN" -filter_complex "$FX" \
  -map "[o1]" -an -c:v libx264 -preset slower -crf 27 -maxrate 2600k -bufsize 5200k -movflags +faststart "$OUT/$NAME.mp4" \
  -map "[o3]" -an -c:v libx264 -preset slower -crf 28 -maxrate 1400k -bufsize 2800k -movflags +faststart "$OUT/$NAME-720.mp4"
ffmpeg -v error -y -i "$OUT/$NAME.mp4" -frames:v 1 -c:v libwebp -quality 80 "$OUT/$NAME-poster.webp"
ls -la "$OUT/$NAME"*
