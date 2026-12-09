#!/bin/zsh
# Usage: breakdown.sh <video.mp4> <outdir>  -> cuts.txt, stats.json, board.jpg (moodboard: one frame per shot, max 24)
set -e
v="$1"; o="$2"; mkdir -p "$o"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
ffmpeg -v error -i "$v" -vf "scdet=threshold=8,metadata=print:file=$o/scd.txt" -an -f null - || true
grep -oE 'lavfi.scd.time=[0-9.]+' "$o/scd.txt" | cut -d= -f2 > "$o/cuts.txt"
n=$(wc -l < "$o/cuts.txt" | tr -d ' ')
python3 -I - "$o/cuts.txt" "$dur" "$o/stats.json" <<'PY'
import sys,json,statistics as s
c=[float(x) for x in open(sys.argv[1]) if x.strip()]; d=float(sys.argv[2])
b=[0]+c+[d]; shots=[round(b[i+1]-b[i],2) for i in range(len(b)-1)]
json.dump({"duration":round(d,1),"cuts":len(c),"cuts_per_10s":round(len(c)/d*10,2),"median_shot":round(s.median(shots),2),"shortest":min(shots),"longest":max(shots),"shots":shots},open(sys.argv[3],"w"),indent=1)
PY
r=$(python3 -I -c "print(24/$dur)")
ffmpeg -v error -y -i "$v" -vf "fps=$r,scale=320:180:force_original_aspect_ratio=decrease,pad=320:180:(ow-iw)/2:(oh-ih)/2:color=0x222222,tile=6x4" -frames:v 1 "$o/board.jpg"
rm -f "$o"/f*.jpg "$o/scd.txt"
