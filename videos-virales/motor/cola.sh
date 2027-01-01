#!/bin/bash
# cola.sh ep1 ep2 ... : produce en orden con 3 procesos
cd ~/maquina; for e in "$@"; do P=3; motor/producir.sh episodios/$e episodios/$e/voz.mp3 ${P} > /tmp/prod_$e.log 2>&1; echo "$e $? $(date +%T)" >> /tmp/cola.log; done
