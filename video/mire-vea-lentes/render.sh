#!/bin/sh
# Genera mire-vea-lentes-promo.mp4: video (render.js) + voz, música con ducking y efectos (audio.py).
set -e; cd "$(dirname "$0")"; mkdir -p build
python3 audio.py
node render.js
ffmpeg -y -v error -i build/video-sin-audio.mp4 -i build/voz.wav -i build/musica.wav -i build/sfx.wav -filter_complex \
 "[1]asplit=2[v][sc];[2]volume=0.32[m];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];[3]volume=0.55[s];[v]volume=1.5[vv];[vv][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart mire-vea-lentes-promo.mp4
echo "listo: mire-vea-lentes-promo.mp4"
