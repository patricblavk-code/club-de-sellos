#!/bin/bash
# mirar.sh <episodio> t1,t2,... : hoja de cuadros con 4 procesos en paralelo -> $SC/<ep>.jpg
cd ~/maquina; SC=/tmp/claude-0/s/802357473196/scratchpad; O=/tmp/m_$1; rm -rf $O; IFS=, read -ra T <<< "$2"; N=${3:-4}
for p in $(seq 0 $((N-1))); do L=""; for i in "${!T[@]}"; do [ $((i%N)) = $p ] && L="$L,${T[$i]}"; done; [ -n "$L" ] && (timeout 200 node motor/render.mjs "http://127.0.0.1:8799/motor/pagina.html?p=episodios/$1" cuadros $O ${L#,} 2>&1 | grep -E "Error|ERROR|escenas.js|k3.js" | cut -c1-220 | head -4)& done; wait
n=$(ls $O | wc -l); ffmpeg -v error -y -pattern_type glob -i "$O/*.jpg" -vf "scale=300:-1,tile=${COL:-7}x$(( (n+${COL:-7}-1)/${COL:-7} ))" -frames:v 1 $SC/$1.jpg; echo $1 $n
