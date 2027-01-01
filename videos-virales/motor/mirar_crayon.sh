#!/bin/bash
# mirar.sh ep t1,t2,... [columnas] -> hoja en scratchpad (2 procesos)
cd ~/crayon; O=/tmp/mc_$1; rm -rf $O; mkdir -p $O; export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
A=$(echo $2 | tr , '\n' | awk 'NR%2' | paste -sd,); B=$(echo $2 | tr , '\n' | awk 'NR%2==0' | paste -sd,)
python3 motor/render.py episodios/$1 cuadros $A $O >/tmp/mc_$1.a 2>&1 & [ -n "$B" ] && python3 motor/render.py episodios/$1 cuadros $B $O >/tmp/mc_$1.b 2>&1; wait; grep -hE "Error|line [0-9]+, in e" /tmp/mc_$1.[ab]
python3 - $O $1 ${3:-7} <<'P'
import cv2,glob,sys,numpy as np
f=sorted(glob.glob(sys.argv[1]+'/*.jpg'));n=int(sys.argv[3]);I=[cv2.resize(cv2.imread(x),(300,533),interpolation=cv2.INTER_AREA) for x in f]
while len(I)%n:I.append(np.zeros_like(I[0]))
cv2.imwrite(f'/tmp/claude-0/s/802357473196/scratchpad/cr_{sys.argv[2]}.jpg',np.vstack([np.hstack(I[i:i+n]) for i in range(0,len(I),n)]));print(len(f))
P
