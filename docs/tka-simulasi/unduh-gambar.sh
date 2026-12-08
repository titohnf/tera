#!/bin/bash
# Unduh gambar soal simulasi (daftar-gambar.txt) ke gambar/, 4 paralel, lewati yang sudah ada.
cd "$(dirname "$0")"
unduh() { u="$1"; case "$u" in /*) u="https://pusmendik.kemendikdasmen.go.id$u";; esac; f="gambar/$(basename "$u")"; [ -s "$f" ] || curl -sfL --max-time 60 -o "$f" "$u" || echo "GAGAL $u"; }
export -f unduh
tr '\n' '\0' < daftar-gambar.txt | xargs -0 -P 4 -n 1 bash -c 'unduh "$0"'
