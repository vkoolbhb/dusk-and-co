#!/usr/bin/env bash
# Contactblad met veilige-zone-lijnen (220 px boven, 350 px onder) voor controle
# gebruik: sheet.sh video.mp4 out.png t1 t2 ...
v=$1; o=$2; shift 2; d=$(mktemp -d); i=0; args=()
for t in "$@"; do
  ffmpeg -v error -y -ss $t -i "$v" -frames:v 1 -vf "drawbox=y=220:w=iw:h=4:color=red@0.9:t=fill,drawbox=y=1570:w=iw:h=4:color=red@0.9:t=fill,scale=360:-1" $d/$i.png
  args+=(-i $d/$i.png); i=$((i+1))
done
ffmpeg -v error -y "${args[@]}" -filter_complex hstack=$i "$o"
