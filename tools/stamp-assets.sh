#!/bin/sh
# Stamp every page's links to assets/css/site.css and assets/js/site.js with a
# short fingerprint of the two files (?v=xxxxxxxx), so browsers fetch the new
# version as soon as either changes instead of using their cached copy.
# Run after editing site.css or site.js, before committing.
cd "$(dirname "$0")/.." || exit 1
v=$(cat assets/css/site.css assets/js/site.js | shasum | cut -c1-8)
for f in *.html; do
  sed -i '' -E \
    -e "s#assets/css/site\.css(\?v=[0-9a-f]+)?\"#assets/css/site.css?v=$v\"#" \
    -e "s#assets/js/site\.js(\?v=[0-9a-f]+)?\"#assets/js/site.js?v=$v\"#" "$f"
done
echo "assets stamped v=$v"
