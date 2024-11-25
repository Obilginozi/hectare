#!/bin/bash
# Moves HCT-*.jpg downloads from ~/Downloads into gemini-hectare (overwrite), skipping exact-size duplicates of other codes.
D="$HOME/mnt/Downloads"; O="$HOME/mnt/Hectare/gemini-hectare"
for f in "$D"/HCT-*.jpg; do [ -f "$f" ] || continue; b=$(basename "$f"); c=${b%%.jpg}; c=${c%% (*}
 if head -c2 "$f" | xxd -p | grep -q ffd8; then cp -f "$f" "$O/$c.jpg" && rm "$f" && echo -n "$c "; else echo -n "BAD:$c "; fi; done
echo; echo "total: $(ls "$O"/HCT-*.jpg | wc -l)"; md5sum "$O"/HCT-*.jpg | sort | uniq -w32 -D | awk '{print "DUP", $2}' | sed 's|.*/||'
