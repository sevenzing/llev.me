#!/usr/bin/env bash
# Build one CV variant and publish it as the only public CV: public/cv.pdf.
# Usage: npm run cv -- <variant>   (variant = file name in cv/ without .tex)
set -euo pipefail
cd "$(dirname "$0")/.."

variant="${1:-}"
if [[ -z "$variant" || ! -f "cv/$variant.tex" ]]; then
  echo "usage: npm run cv -- <variant>" >&2
  echo "variants: $(ls cv/*.tex | xargs -n1 basename | sed 's/\.tex$//' | tr '\n' ' ')" >&2
  exit 1
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

tectonic --outdir "$tmp" "cv/$variant.tex"
cp "$tmp/$variant.pdf" public/cv.pdf
echo "public/cv.pdf <- cv/$variant.tex"
