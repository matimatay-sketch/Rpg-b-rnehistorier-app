#!/bin/sh
# Bygger den udgivne web-app i mappen dist/: kun appens egne filer, ikke tests, docs og værktøjer.
# Cloudflare Pages: byggekommando "sh tools/byg-web.sh", output-mappe "dist".
# Kommer der en ny mappe eller fil, som appen bruger (fx i SHELL i sw.js), skal den på listen her. Testen tests/web.test.mjs tjekker det.
set -eu
cd "$(dirname "$0")/.."
rm -rf dist
mkdir dist
for f in index.html privatliv.html sw.js manifest.webmanifest icons fonts js art stories _headers; do
  cp -R "$f" dist/
done
# Googles bekræftelsesfil til Google Play-appen (assetlinks.json), når den findes.
if [ -d .well-known ]; then cp -R .well-known dist/; fi
echo "dist/ er klar"
